import {Component, OnInit, ViewChild} from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService} from "primeng/api";
import {Category} from "../../model/category";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {CategoryService} from "../../service/category.service";
import { CustomValidators } from 'src/app/validator/sync/custom-validators';
import { MessageValidators } from 'src/app/validator/message-validators';
import {Table, TableLazyLoadEvent} from "primeng/table";
import { ExcelExportService, LoadDataRequest } from 'src/app/service/excel-export.service';
import { CategoryExcel } from 'src/app/model/category-excel';
import {Constants} from "../../utilities/constants";
import {findIndexById} from "../../utilities/function";

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss']
})
export class CategoryComponent implements OnInit {

    totalRecords: number;
    perPage = 10;
    lazyLoadEvent: TableLazyLoadEvent;
    cols: any[];
    dialog: boolean;
    submitted: boolean;
    categories: Category[] = [];
    category: Category;
    modelForm: FormGroup;
    items: MenuItem[];
    formSearch: FormGroup;
    @ViewChild('dt1') pTable: Table;
    constructor(private readonly categoryService: CategoryService, private readonly messageService: MessageService,
                readonly excelExportService: ExcelExportService<Category, CategoryExcel>,
                private readonly confirmationService: ConfirmationService, private readonly fb: FormBuilder) { }

    ngOnInit(): void {
        this.cols = [
            { field: 'actions', header: '#', width: '20px', minWidth: '5rem' },
            { field: 'createdAt', header: 'Fecha registro', width: '200px' },
            { field: 'name', header: 'Nombre', width: '200px' },
            { field: 'code', header: 'Codigo', width: '150px' },
            { field: 'actions', header: '', width: '100px' }
        ];
        this.getItemTitle();
        this.buildFormSearch();
    }

    getItemTitle(){
        this.items = [
            {label: 'Categorías', icon: 'pi pi-fw pi-box'},
        ];
    }

    builderForm() {
        this.modelForm = this.fb.group({
            name: [ '', [Validators.required, CustomValidators.whiteSpaces]],
            code: [ '', [CustomValidators.whiteSpaces]],
        });
    }

    buildFormSearch() {
        this.formSearch = this.fb.group({
            name: [null, []]
        })
    }

    formToModel(): void {
        this.category.name = this.modelForm.value.name;
        this.category.code = this.modelForm.value.code;

    }

    modelToForm(model: Category): void {
        this.modelForm.patchValue({
            name: model.name,
            code: model.code,
        });

    }

    get categoryDepartment() {
        return this.modelForm.get('categoryDepartment');
    }

    get name() {
        return this.modelForm.get('name');
    }

    get code() {
        return this.modelForm.get('code');
    }

    get nameSearch() {
        return this.formSearch.get('name');
    }


    loadLazy(event: TableLazyLoadEvent) {
        let params = [];
        this.lazyLoadEvent = event;
        this.perPage = event.rows;
        const pageNumber = event.first / this.perPage;

        params.push(`pageNumber=${pageNumber}`);
        params.push(`perPage=${this.perPage}`);

        if (event.sortField) {
            params.push(`sortField=${event.sortField}`);
            params.push(`sortOrder=${event.sortOrder}`);
        } else{
            params.push(`sortOrder=${-1}`);
            params.push(`sortField=createdAt`);
        }
        
        params = params.concat(this.filterParams);

        this.categoryService.findAllPage(params.join('&')).subscribe(data => {
                this.categories = data['content'];
                this.totalRecords = data['totalElements'];
            },
            error => {
                this.categories = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            });
    }

    get filterParams(): string[] {
        const params = [];
        if (this.nameSearch.value){
            params.push(`name=${this.nameSearch.value}`);
        }

        return params;
    }

    hideDialog() {
        this.dialog = false;
        this.submitted = false;
    }

    isValidField(field: string | number) {
        return  MessageValidators.show(this.modelForm, field);
    }

    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.modelForm, field);
    }

    open() {
        this.category = {};
        this.builderForm();
        this.dialog = true;
    }

    edit(category: Category) {
        this.category = {...category};
        this.builderForm();
        this.modelToForm(category);
        this.dialog = true;
    }

    get isInvalidForm(): boolean {
        if (this.modelForm.invalid) {
            this.modelForm.markAllAsTouched();
            this.showMsg('warn', 'Por favor, ingrese los datos de forma correcta.')
        }
        return this.modelForm.invalid;
    }

    get isPristineForm(): boolean {
        if (this.modelForm.pristine) {
            this.showMsg('info', 'Por favor, edite al menos un campo.')
        }
        return this.modelForm.pristine;
    }

    save() {
        if (this.isInvalidForm) return;
        if (this.isPristineForm) return;
        this.formToModel();
        const categoryId = this.category.id;
        this.categoryService.save(this.category).subscribe(data => {
            if (categoryId) {
                this.categories[findIndexById(data.id, this.categories)] = data;
                this.showMsg('success', 'Registro actualizado');
            } else {
                this.categories.unshift(data);
                this.showMsg('success', 'Registro creado');
            }
            this.dialog = false;
        }, error => {
            const errorMessage =
                error.error.message !== undefined
                    ? error.error.message
                    : Constants.ERROR_MESSAGE;
            this.showMsg('error', errorMessage);
        });

        this.categories = [...this.categories];
        this.category = {};
    }

    delete(category: Category) {
        this.confirmationService.confirm({
            message: `¿Está seguro de eliminar la categoría <strong>${category.name}</strong>?`,
            header: 'Confirmar',
            icon: 'pi pi-trash',
            key: 'deleteCategory',
            acceptLabel: 'Aceptar',
            acceptButtonStyleClass: 'p-button-success p-button-outlined p-button-rounded',
            rejectLabel: 'Cancelar',
            rejectButtonStyleClass: 'p-button-danger p-button-outlined p-button-rounded',
            accept: () => {
                this.category = {};
                this.categoryService.delete(category.id).subscribe(data => {
                    this.categories = this.categories.filter(val => val.id !== category.id);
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

    search() {
        this.pTable.reset();
    }

    refreshTable() {
        if (this.lazyLoadEvent) {
            this.loadLazy(this.lazyLoadEvent);
        }
    }

    clearFilter(){
        this.buildFormSearch();
    }

    exportExcel() {
        const loadDataRequest: LoadDataRequest<Category, CategoryExcel> = {
            service: this.categoryService,
            generalExcel: new CategoryExcel(),
            filterParams: this.filterParams,
            rowsPerPage: 500,
            filename: 'Category',
            headerHeight: 21,
            rowHeight: 18,
            tableColor: '4444a3',
            headerColor: 'FFFFFF',
            horizontalRowAlign: 'center',
            verticalRowAlign: 'middle'
        }
        this.excelExportService.exportExcel(loadDataRequest);
    }

    showMsg(type: string, msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Categoría', detail: msg });
    }

}
