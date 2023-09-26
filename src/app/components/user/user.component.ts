import {Component, OnInit, ViewChild} from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService} from "primeng/api";
import {User} from "../../model/user";
import {FormBuilder, FormGroup} from "@angular/forms";
import {UserService} from "../../service/user.service";
import {Constants} from "../utilities/shared/constants";
import {findIndexById} from "../utilities/shared/function";
import {Table} from "primeng/table";
import { ExcelExportService, LoadDataRequest } from 'src/app/service/excel-export.service';
import { UserExcel } from 'src/app/model/user-excel';
import { HEADERS_NAME, HEADERS_WIDTH } from '../const/user-params';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss']
})
export class UserComponent implements OnInit {

    totalRecords: number;
    perPage = 10;
    lazyLoadEvent: LazyLoadEvent;
    cols: any[];
    users: User[] = [];
    user: User;
    userDialog: boolean;
    isSuperUser = false;
    items: MenuItem[];
    formSearch: FormGroup;
    @ViewChild('dt1') pTable: Table;
    headersName = HEADERS_NAME;
    headersWidth = HEADERS_WIDTH;

    constructor(private readonly userService: UserService, private readonly messageService: MessageService,
                readonly excelExportService: ExcelExportService,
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
            { field: 'actions', header: '#', width: '20px', minWidth: '5rem' },
            { field: 'createdAt', header: 'Fecha registro', width: '85px', minWidth: '50px'},
            { field: 'username', header: 'Usuario', width: '110px', minWidth: '50px'},
            { field: 'person.name', header: 'Nombres', width: '100px', minWidth: '50px'},
            { field: 'person.fatherLastName', header: 'Apellidos', width: '130px', minWidth: '50px'},
            { field: 'person.cellphone', header: 'Celular', width: '75px', minWidth: '50px'},
            { field: 'accessProfile.name', header: 'Perfil de acceso', width: '120px', minWidth: '50px'},
            { field: 'active', header: 'Estado', width: '85px', minWidth: '50px'},
            { field: 'actions', header: '', width: '70px', minWidth: '50px'},
        ];
    }

    buildFormSearch() {
        this.formSearch = this.fb.group({
            username: [null, []],
            name: [null, []]
        })
    }

    loadLazy(event: LazyLoadEvent) {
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
                console.log(errorMessage);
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
                    this.showMsg('success', 'Registro actualizado', 'Usuario');
                } else {
                    this.users.push(user);
                    this.showMsg('success', 'Registro creado', 'Usuario');
                }
                this.users = [...this.users];
                this.userDialog = outputUser.show;
            },
            error: (error) => {
                if (userId) {
                    this.showMsg('error', 'Registro no actualizado', 'Usuario');
                } else {
                    this.showMsg('error', 'Registro no creado', 'Usuario');
                }
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage, 'Usuario');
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
            message: 'Esta seguro de eliminar al usuario \n'.concat(model.username).concat(' ?'),
            header: 'Confirmar',
            icon: 'pi pi-exclamation-triangle',
            key: 'deleteUser',
            accept: () => {
                this.users = this.users.filter(val => val.id !== model.id);
                this.user = {};
                this.userService.delete(model.id).subscribe(() => {
                    this.showMsg('success', 'Se eliminó correctamente', 'Usuario');
                }, error => {
                    const errorMessage =
                        error.message !== undefined
                            ? error.message
                            : Constants.ERROR_MESSAGE;
                    this.showMsg('error', errorMessage, 'Usuario');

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
            generalExcel: new UserExcel(User.initialize()),
            filterParams: this.filterParams,
            rowsPerPage: 500,
            filename: 'User',
            headerColumns: this.headersName,
            columnsWidth: this.headersWidth,
            headerHeight: 21,
            rowHeight: 18,
            tableColor: '4444a3',
            headerColor: 'FFFFFF',
            horizontalRowAlign: 'center',
            verticalRowAlign: 'middle'
        }
        this.excelExportService.loadData(LoadDataRequest);
    }

    showMsg(type: string, msg: string, title: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: title, detail: msg });
    }

}
