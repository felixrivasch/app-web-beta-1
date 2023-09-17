import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {DatePipe, HashLocationStrategy, LocationStrategy} from '@angular/common';
import {AppComponent} from './app.component';
import {AppRoutingModule} from './app-routing.module';
import {AppLayoutModule} from './layout/app.layout.module';
import {NotfoundComponent} from './components/notfound/notfound.component';
import {ProductService} from './service/product.service';
import {CountryService} from './service/country.service';
import {CustomerService} from './service/customer.service';
import {EventService} from './service/event.service';
import {IconService} from './service/icon.service';
import {NodeService} from './service/node.service';
import {PhotoService} from './service/photo.service';
import {HTTP_INTERCEPTORS, HttpClient} from "@angular/common/http";
import {LoaderInterceptor} from "./config/loader-interceptor";
import {UserService} from "./service/user.service";
import {AuthService} from "./service/auth.service";
import {LocalStorageService} from "./service/local-storage.service";
import {ConfirmationService, MessageService} from "primeng/api";
import {LoaderRequestService} from "./service/loader-request.service";
import {ProfileService} from "./service/profile.service";
import {LoaderComponent} from "./layout/loader/loader.component";
import {NgxSpinnerModule} from "ngx-spinner";
import {CompanyService} from "./service/company.service";
import {CommercialItemService} from "./service/commercial-item.service";
import {SucursalService} from "./service/sucursal.service";
import {UbigeeService} from "./service/ubigee.service";
import {AccessProfileService} from "./service/access-profile.service";
import {ModuleAccessService} from "./service/module-access.service";
import {DocumentTypeService} from "./service/document-type.service";
import {SupplierService} from "./service/supplier.service";
import {CategoryService} from "./service/category.service";
import {UnitCodeService} from "./service/unit-code.service";
import {VoucherConfigurationService} from "./service/voucher-configuration.service";
import {TranslateHttpLoader} from "@ngx-translate/http-loader";
import {TranslateLoader, TranslateModule} from '@ngx-translate/core';
import {VoucherTypeService} from "./service/voucher-type.service";
import {PurchaseService} from "./service/purchase.service";
import {SaleStationService} from "./service/sale-station.service";
import {BrandService} from "./service/brand.service";
import {InventoryService} from "./service/inventory.service";
import {ParameterService} from './service/parameter.service';
import {InventoryAdjusmentService} from "./service/inventory-adjusment.service";
import { SaleService } from './service/sale.service';

@NgModule({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    declarations: [
        AppComponent, NotfoundComponent, LoaderComponent,
    ],
    imports: [
        AppRoutingModule,
        AppLayoutModule,
        NgxSpinnerModule,
        TranslateModule.forRoot({
            loader: {
                provide: TranslateLoader,
                useFactory: httpTranslateLoader,
                deps: [HttpClient]
            }
        }),
    ],
    providers: [
        {provide: LocationStrategy, useClass: HashLocationStrategy},
        {
            provide: HTTP_INTERCEPTORS,
            useClass: LoaderInterceptor,
            multi: true
        },
        CountryService, CustomerService, EventService, IconService, NodeService,
        PhotoService, ProductService,UserService, AuthService, LocalStorageService,
        LoaderRequestService, MessageService, ProfileService, ConfirmationService, CompanyService,CommercialItemService,
        SucursalService, UbigeeService, AccessProfileService, ModuleAccessService, DocumentTypeService, SupplierService,
        CategoryService, UnitCodeService, VoucherConfigurationService, VoucherTypeService, PurchaseService,
        SaleStationService, BrandService, DatePipe, InventoryService, ParameterService, InventoryAdjusmentService, SaleService
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }
export function httpTranslateLoader(http: HttpClient): any {
    return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}
