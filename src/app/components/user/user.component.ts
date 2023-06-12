import { Component, OnInit } from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MessageService} from "primeng/api";
import {User} from "../../model/user";
import {AccessProfile} from "../../model/access-profile";
import {FormArray, FormBuilder, FormGroup, Validators} from "@angular/forms";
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
    listProfile: AccessProfile[] = [];
    user: User;
    dialog: boolean;
    submitted: boolean;
    username: string;
    filterGlobal: string;
    token: any;
    authorities: string[] = [];
    modelForm: FormGroup;
    officesSource: Sucursal[] = [];
    // officesSourceClone: Office[] =[];
    // officesTarget: Office[] = [];
    companies: Company[] = [];
    dialogClient: boolean;
    isSuperUser = false;
    constructor(private readonly userService: UserService, private readonly messageService: MessageService, private readonly confirmationService: ConfirmationService,
                private readonly profileService: AccessProfileService, private readonly router: Router, public fb: FormBuilder,
                private readonly officeService: SucursalService, private readonly companyService: CompanyService) { }

    ngOnInit(): void {
        this.loadProfiles();
        this.loadOffices();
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

    loadCompanies() {
        this.companies = [];
        this.companyService.findAll().subscribe((data: Company[]) => {
            this.companies = data;
        }, error => {
            this.companies = [];
            const errorMessage =
                error.message !== undefined
                    ? error.message
                    : Constants.ERROR_MESSAGE;
            console.log(errorMessage);
        });
    }

    loadOffices() {
        this.officeService.findAll().subscribe( data => {
            this.officesSource = data;
            // this.officesSourceClone = data;
            // this.officesTarget = [];
        });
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

    loadProfiles() {
        this.profileService.findAll().subscribe((data: any) => {
                this.listProfile = data;
            },
            error => {
                this.listProfile = [];
                const errorMessage =
                    error.message !== undefined
                        ? error.message
                        : Constants.ERROR_MESSAGE;
                console.log(errorMessage);
            });
    }

    builderForm() {
        this.modelForm = this.fb.group({
            username: ['', [Validators.required, Validators.email]],
            profile: ['', [Validators.required]],
            name: ['', [Validators.required]],
            lastName: ['', [Validators.required]],
            cellphone: [null, [Validators.required]],
            phone: [''],
            offices: this.fb.array([], [Validators.required]),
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
        return this.modelForm.get('offices') as FormArray;
    }

    formToModel(): void {
        this.user.username = this.modelForm.value.username;
        this.user.name = this.modelForm.value.name;
        this.user.lastName = this.modelForm.value.lastName;
        this.user.accessProfile = this.modelForm.value.accessProfile;
      //  this.user.cellphone = this.modelForm.value.cellphone;
        //this.user.offices = this.officesTarget;

    }

    modelToForm(model: User): void {
        this.modelForm.patchValue({
            username: model.username,
            name: model.name,
            lastName: model.lastName,
            accessProfile: model.accessProfile,
           // cellphone: model.cellphone,
        });

    }



    edit(user: User) {
        this.user = { ...user };
       // this.officesTarget = [];
        // const offices = [];
        // let codes = [];
        // codes =  user.offices.map(m => {
        //     this.officesTarget.push(m);
        //     return m.id;
        // });
        // this.officesSourceClone.map(m => {
        //     const existe = codes.includes(m.id);
        //     if (!existe){
        //         offices.push(m);
        //     }
        // });
        //this.officesSource = offices;
        this.builderForm();
        this.addOffice();
        this.modelToForm(user);
        this.dialog = true;
    }

    hideDialog() {
        this.dialog = false;
        this.dialogClient = false;
    }


    open() {
        this.user = {};
        this.builderForm();
        this.loadOffices();
        this.dialog = true;
    }

    openClient() {
        this.user = {};
        this.builderForm();
        this.loadOffices();
        this.dialogClient = true;
    }

    clearFilter() {
        this.username = undefined;
        this.filterGlobal = undefined;
    }

    save() {
        if (this.modelForm.valid) {
            this.formToModel();
            const userId = this.user.id;
            this.userService.save(this.user).subscribe((data: any) => {
                if (userId) {
                    this.users[findIndexById(data.id, this.users)] = data;
                    this.showMsg('success', 'Registro actualizado', 'Usuario');
                } else {
                    this.users.push(data);
                    this.showMsg('success', 'Registro creado', 'Usuario');
                }

            }, error => {
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage, 'Usuario');
            });
            this.users = [...this.users];
            this.dialog = false;
            this.user = {};
        }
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
            message: 'Esta seguro de eliminar \n'.concat(model.username).concat(' ?'),
            header: 'Confirmar',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.users = this.users.filter(val => val.id !== model.id);
                this.user = {};
                this.userService.delete(model.id).subscribe(data => {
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

