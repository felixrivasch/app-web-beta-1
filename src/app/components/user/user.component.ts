import {Component, OnInit, ViewChild} from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService} from "primeng/api";
import {User} from "../../model/user";
import {FormBuilder, FormGroup} from "@angular/forms";
import {UserService} from "../../service/user.service";
import {Table, TableLazyLoadEvent} from "primeng/table";
import { ExcelExportService, LoadDataRequest } from 'src/app/service/excel-export.service';
import { UserExcel } from 'src/app/model/user-excel';
import {Constants} from "../../utilities/constants";
import {findIndexById} from "../../utilities/function";

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss']
})
export class UserComponent implements OnInit {

    totalRecords: number;
    perPage = 10;
    lazyLoadEvent: TableLazyLoadEvent;
    cols: any[];
    users: User[] = [];
    user: User;
    userDialog: boolean;
    isSuperUser = false;
    items: MenuItem[];
    formSearch: FormGroup;
    @ViewChild('dt1') pTable: Table;

    constructor(private readonly userService: UserService, private readonly messageService: MessageService,
                readonly excelExportService: ExcelExportService<User, UserExcel>,
                private readonly confirmationService: ConfirmationService, public fb: FormBuilder) { }

    ngOnInit(): void {
        this.buildCols();
        this.getItemTitle();
        this.buildFormSearch();
    }

    getItemTitle(){
        this.items = [
            {label: 'Usuarios', icon: 'pi pi-fw pi-users'},
        ];
    }

    buildCols() {
        this.cols = [
            { field: 'actions', header: '#', width: '2rem', minWidth: '2rem' },
            { field: 'createdAt', header: 'Fecha registro', width: '12rem', minWidth: '12rem'},
            { field: 'username', header: 'Usuario', width: '10rem', minWidth: '10rem'},
            { field: 'person.name', header: 'Nombres', width: '12rem', minWidth: '12rem'},
            { field: 'person.fatherLastName', header: 'Apellidos', width: '15rem', minWidth: '15rem'},
            { field: 'cellphone', header: 'Celular', width: '8rem', minWidth: '8rem'},
            { field: 'email', header: 'Email', width: '20rem', minWidth: '20rem'},
            { field: 'accessProfile.name', header: 'Perfil de acceso', width: '12rem', minWidth: '12rem'},
            { field: 'status', header: 'Estado', width: '8rem', minWidth: '8rem'},
            { field: 'actions', header: '', width: '10rem', minWidth: '8rem'},
        ];
    }

    buildFormSearch() {
        this.formSearch = this.fb.group({
            username: [null, []],
            name: [null, []]
        })
    }

    loadLazy(event: TableLazyLoadEvent) {
        let params = [];
        this.perPage = event.rows;
        this.lazyLoadEvent = event;
        const pageNumber = event.first / this.perPage;

        params.push(`pageNumber=${pageNumber}`);
        params.push(`perPage=${this.perPage}`);

        if (event.sortOrder) {
            params.push(`sortOrder=${event.sortOrder}`);
        }
        if (event.sortField) {
            params.push(`sortField=${event.sortField}`);
        }

        params = params.concat(this.filterParams);
        this.users = [];
        this.userService.findAllPage(params.join('&')).subscribe(data => {
                this.users = data['content'];
                this.totalRecords = data['totalElements'];
            },
            error => {
                this.users = [];
                const errorMessage =
                    error.message !== undefined
                        ? error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage)
            });
    }

    edit(user: User) {
        this.user = { ...user };
        this.userDialog = true;
    }

    open() {
        this.userDialog = true;
    }

    clearFilter() {
        this.buildFormSearch();

    }

    saveUser(outputUser: {user: User, show: boolean}) {
        let userId: number = undefined;
        if(!outputUser.user) {
            this.userDialog = outputUser.show;
            this.user = null;
            return;
        }
        userId = outputUser.user.id
        this.userService.save(outputUser.user).subscribe({
            next: (user) => {
                if (userId) {
                    this.users[findIndexById(user.id, this.users)] = user;
                    this.showMsg('success', 'Registro actualizado');
                } else {
                    this.users.push(user);
                    this.showMsg('success', 'Registro creado');
                }
                this.users = [...this.users];
                this.userDialog = outputUser.show;
            },
            error: (error) => {
                if (userId) {
                    this.showMsg('error', 'Registro no actualizado');
                } else {
                    this.showMsg('error', 'Registro no creado');
                }
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            }
        })
    }

    get nameSearch() {
        return this.formSearch.get('name');
    }

    get usernameSearch() {
        return this.formSearch.get('username');
    }

    get filterParams(): string[] {
        const params = [];
        if (this.nameSearch.value){
            params.push(`name=${this.nameSearch.value}`);
        }
        if (this.usernameSearch.value){
            params.push(`username=${this.usernameSearch.value}`);
        }

        return params;
    }

    delete(model: User) {
        this.confirmationService.confirm({
            message: `¿Esta seguro de eliminar al usuario <strong>${model.username}</strong>?`,
            header: 'Confirmar',
            icon: 'pi pi-trash',
            key: 'deleteUser',
            acceptLabel: 'Aceptar',
            acceptButtonStyleClass: 'p-button-success p-button-outlined p-button-rounded',
            rejectLabel: 'Cancelar',
            rejectButtonStyleClass: 'p-button-danger p-button-outlined p-button-rounded',
            accept: () => {
                this.users = this.users.filter(val => val.id !== model.id);
                this.user = null;
                this.userService.delete(model.id).subscribe(() => {
                    this.showMsg('success', 'Se eliminó correctamente');
                }, error => {
                    const errorMessage =
                        error.message !== undefined
                            ? error.message
                            : Constants.ERROR_MESSAGE;
                    this.showMsg('error', errorMessage);

                });

            }
        });
    }

    refreshTable() {
        if (this.lazyLoadEvent) {
            this.loadLazy(this.lazyLoadEvent);
        }
    }

    search() {
       this.pTable.reset();
    }

    exportExcel() {
        const LoadDataRequest: LoadDataRequest<User, UserExcel> = {
            service: this.userService,
            generalExcel: new UserExcel(),
            filterParams: this.filterParams,
            rowsPerPage: 500,
            filename: 'User',
            headerHeight: 21,
            rowHeight: 18,
            tableColor: '4444a3',
            headerColor: 'FFFFFF',
            horizontalRowAlign: 'center',
            verticalRowAlign: 'middle'
        }
        this.excelExportService.exportExcel(LoadDataRequest);
    }

    showMsg(type: string, msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Usuario', detail: msg });
    }

}
