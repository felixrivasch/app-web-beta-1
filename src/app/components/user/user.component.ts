import { Component, OnInit } from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService} from "primeng/api";
import {User} from "../../model/user";
import {FormBuilder} from "@angular/forms";
import {UserService} from "../../service/user.service";
import {Constants} from "../utilities/shared/constants";
import {findIndexById} from "../utilities/shared/function";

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
    username: string;
    filterGlobal: string;
    dialogClient: boolean;
    isSuperUser = false;
    items: MenuItem[];

    constructor(private readonly userService: UserService, private readonly messageService: MessageService,
                private readonly confirmationService: ConfirmationService, public fb: FormBuilder) { }

    ngOnInit(): void {
        this.buildCols();
        this.getItemTitle();
    }

    getItemTitle(){
        this.items = [
            {label: 'Usuarios', icon: 'pi pi-fw pi-users'},
        ];
    }

    buildCols() {
        this.cols = [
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

    loadLazy(event: LazyLoadEvent) {
        const params = [];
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

        if (this.username !== undefined) {
            params.push(`username=${this.username}`);
        }

        if (this.filterGlobal !== undefined) {
            params.push(`filterGlobal=${this.filterGlobal}`);
        }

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

    openClient() {
        this.user = {};
        this.dialogClient = true;
    }

    clearFilter() {
        this.username = undefined;
        this.filterGlobal = undefined;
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

    // saveClientUser() {
    //     if (this.modelForm.valid) {
    //         this.formToModel();
    //         const userId = this.user.id;
    //         this.userService.saveUserClient(this.user).subscribe(data => {
    //             if (userId) {
    //                 this.listUser[findIndexById(data.id, this.listUser)] = data;
    //                 this.showMsg('success', 'Registro actualizado', 'Usuario');
    //             } else {
    //                 this.listUser.push(data);
    //                 this.showMsg('success', 'Registro creado', 'Usuario');
    //             }
    //
    //         }, error => {
    //             const errorMessage =
    //                 error.error.message !== undefined
    //                     ? error.error.message
    //                     : Constants.ERROR_MESSAGE;
    //             this.showMsg('error', errorMessage, 'Usuario');
    //         });
    //         this.listUser = [...this.listUser];
    //         this.dialogClient = false;
    //         this.user = {};
    //     }
    // }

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
        if (this.lazyLoadEvent) {
            this.lazyLoadEvent.first = 0;
            this.loadLazy(this.lazyLoadEvent);
        }
    }

    showMsg(type: string, msg: string, title: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: title, detail: msg });
    }

}
