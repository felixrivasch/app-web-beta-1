import { Component, OnInit } from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MessageService} from "primeng/api";
import {User} from "../../model/user";
import {AccessProfile} from "../../model/access-profile";
import {EmailValidator, FormArray, FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Sucursal} from "../../model/sucursal";
import {Company} from "../../model/company";
import {UserService} from "../../service/user.service";
import {Router} from "@angular/router";
import {AccessProfileService} from "../../service/access-profile.service";
import {CompanyService} from "../../service/company.service";
import {SucursalService} from "../../service/sucursal.service";
import {Constants} from "../utilities/shared/constants";
import {findIndexById} from "../utilities/shared/function";
import {LocalStorageService} from "../../service/local-storage.service";
import {DocumentTypeService} from "../../service/document-type.service";
import {DocumentType} from "../../model/document-type";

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
    submitted: boolean;
    username: string;
    filterGlobal: string;
    token: any;
    authorities: string[] = [];
    modelForm: FormGroup;
    // officesSourceClone: Office[] =[];
    // officesTarget: Office[] = [];
    companies: Company[] = [];
    dialogClient: boolean;
    isSuperUser = false;
    constructor(private readonly userService: UserService, private readonly messageService: MessageService, private readonly confirmationService: ConfirmationService,
                private readonly profileService: AccessProfileService, private readonly router: Router, public fb: FormBuilder,
                private readonly sucursalService: SucursalService, private readonly companyService: CompanyService,
                private readonly documentTypeService: DocumentTypeService) { }

    ngOnInit(): void {
        //this.loadCompanies();
        // if (this.userLogueo.profile === 'SUPER ADMINISTRADOR') {
        //     this.isSuperUser = true;
        // }
        this.cols = [
            { field: 'name', header: 'Nombres', width: '150px' },
            { field: 'lastName', header: 'Apellidos', width: '150px' },
            { field: 'cellphone', header: 'Celular', width: '100px' },
            { field: 'username', header: 'Usuario', width: '150px' },
            { field: 'profile', header: 'Perfil', width: '150px' },
            { field: 'active', header: 'Estado', width: '100px' },
            { field: 'accion', header: '', width: '100px' }
        ];

    }

    loadLazy(event: LazyLoadEvent) {
        const params = [];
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

    get usuario() {
        return this.modelForm.get('username');
    }

    get profile() {
        return this.modelForm.get('profile');
    }

    get name() {
        return this.modelForm.get('name');
    }

    get lastName() {
        return this.modelForm.get('lastName');
    }

    get cellphone() {
        return this.modelForm.get('cellphone');
    }

    get offices(): FormArray {
        return this.modelForm.get('sucursales') as FormArray;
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
        if(!outputUser.user) {
            this.userDialog = outputUser.show;
            return;
        }
        const userId = this.user.id;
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
        this.userDialog = outputUser.show;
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



    deleteOffice() {

        const itemsFa = this.modelForm.get('offices') as FormArray;
        itemsFa.clear();
        // this.officesTarget.forEach(office => {
        //     itemsFa.push(this.createItemFormOffices(office));
        // })
    }

    addOffice() {
        const itemsFa = this.modelForm.get('offices') as FormArray;
        itemsFa.clear();
        // this.officesTarget.forEach(office => {
        //     itemsFa.push(this.createItemFormOffices(office));
        // })

    }

    createItemFormOffices(ofice?: any): FormGroup {
        return this.fb.group({
            office: [ofice, [Validators.required]]
        });
    }
}

