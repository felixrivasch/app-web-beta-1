import { Component, OnInit } from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MessageService} from "primeng/api";
import {CompanyService} from "../../layout/service/company.service";
import {Company} from "../../model/company";
import {Constants} from "../utilities/shared/constants";

@Component({
  selector: 'app-company',
  templateUrl: './company.component.html',
  styleUrls: ['./company.component.scss']
})
export class CompanyComponent implements OnInit {

    totalRecords: number | undefined;
    perPage = 20;
    lazyLoadEvent: LazyLoadEvent | undefined;
    cols: any[] = [];
    dialog: boolean = false;
    dialogModule: boolean = false;
    submitted: boolean = false;
    companies: Company[] = [];
    company: Company;
    // commercialItems: CommercialItem[] = [];
    // modulesAccess: ModuleAccess[] =[];
    // modulesAccessClone: ModuleAccess[] =[];
    // draggedModule: ModuleAccess;
    // selectedModules: ModuleAccess[] = [];
    nameCompany: string | undefined;

  constructor(private readonly companyService: CompanyService,
              private readonly messageService: MessageService, private readonly confirmationService: ConfirmationService) { }

  ngOnInit(): void {
  }

    // loadModules(){
    //     this.moduleAccessService.findAll().subscribe((data: ModuleAccess[]) => {
    //             this.modulesAccess = data;
    //             this.modulesAccessClone = data;
    //         },
    //         error => {
    //             this.modulesAccess = [];
    //             const errorMessage =
    //                 error.message !== undefined
    //                     ? error.message
    //                     : Constants.ERROR_MESSAGE;
    //             console.log(errorMessage);
    //         });
    // }

    // loadCommercialItem() {
    //     this.commercialItemService.findAll().subscribe((data: CommercialItem[]) => {
    //         this.commercialItems = data;
    //     });
    // }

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

        this.companyService.findAllPage(params.join('&')).subscribe((data: Company[]) => {
                this.companies = data['content'];
                this.totalRecords = data['totalElements'];
            },
            error => {
                this.companies = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                console.log(errorMessage);
            });
    }

    hideDialog() {
        this.dialog = false;
        this.dialogModule = false;
        this.submitted = false;
    }

    open() {
        this.company = {};
        this.submitted = false;
        this.dialog = true;
    }

    edit(company: Company) {
        this.company = {...company};
        this.dialog = true;
    }

    // viewModules(company: Company) {
    //     this.nameCompany = company.name;
    //     this.company = {...company};
    //     this.selectedModules = [];
    //     this.modulesAccess = this.modulesAccessClone;
    //     console.log(company);
    //     if (this.company.accessModules.length > 0) {
    //         this.selectedModules = this.company.accessModules;
    //         const modules = [];
    //         let codes = [];
    //         codes =  this.selectedModules.map(m => {
    //             return m.id;
    //         });
    //         this.modulesAccess.map(m => {
    //             const existe = codes.includes(m.id);
    //             if (!existe){
    //                 modules.push(m);
    //             }
    //         });
    //         this.modulesAccess = modules;
    //     }
    //     this.dialogModule = true;
    //
    // }

    // dragStart(event, module: ModuleAccess) {
    //     this.draggedModule = module;
    // }
    //
    // dragEnd(event) {
    //     this.draggedModule = null;
    // }

    // drop(event) {
    //     if (this.draggedModule) {
    //         const draggedModuleIndex = this.findIndexModule(this.draggedModule);
    //         this.selectedModules = [...this.selectedModules, this.draggedModule];
    //         this.modulesAccess = this.modulesAccess.filter((val,i) => i !== draggedModuleIndex);
    //         this.draggedModule = null;
    //     }
    // }


    save() {
        this.submitted = true;
        // @ts-ignore
        if (this.company.name !== undefined) {
            //this.company.accessModules = this.selectedModules;
            // @ts-ignore
            const companyId = this.company.id;
            this.companyService.save(this.company).subscribe((data: Company) => {
                if (companyId){
                    this.companies[this.findIndexById(data.id)] = data;
                } else {
                    this.companies.push(data);
                }
                this.showMsg('success', 'Se guardo correctamente');
            }, error => {
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            });

            this.companies = [...this.companies];
            this.dialog = false;
            this.dialogModule = false;
            this.company = {};
        }
    }

    delete(company: Company) {
        this.confirmationService.confirm({
            message: 'Esta seguro de eliminar la Empresa '.concat(<string>company.name).concat(' ?'),
            header: 'Confirmar',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.company = {};
                this.companyService.delete(company.id).subscribe(data => {
                    this.companies = this.companies.filter(val => val.id !== company.id);
                    this.showMsg('success', 'Se eliminó correctamente');
                }, error => {
                    const errorMessage =
                        error.error.message !== undefined
                            ? error.error.message
                            : Constants.ERROR_MESSAGE;
                    this.showMsg('error', errorMessage);

                });
            }
        });
    }

    findIndexById(id: number | undefined): number {
        let index = -1;
        for (let i = 0; i < this.companies.length; i++) {
            if (this.companies[i].id === id) {
                index = i;
                break;
            }
        }
        return index;
    }

    // findIndexModule(module: ModuleAccess) {
    //     let index = -1;
    //     for (let i = 0; i < this.modulesAccess.length; i++) {
    //         if (module.id === this.modulesAccess[i].id) {
    //             index = i;
    //             break;
    //         }
    //     }
    //     return index;
    // }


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

    showMsg(type: string, msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Empresa', detail: msg });
    }

}
