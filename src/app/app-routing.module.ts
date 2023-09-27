import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { NotfoundComponent } from './components/notfound/notfound.component';
import { AppLayoutComponent } from "./layout/app.layout.component";
import {LoginComponent} from "./components/auth/login/login.component";

@NgModule({
    imports: [
        RouterModule.forRoot([
            { 
                path: '', component: LoginComponent,
                children: [
                    {
                        path: '',
                        pathMatch: 'full',
                        redirectTo: 'auth'
                    },
                    { path: 'auth', loadChildren: () => import('./components/auth/auth.module').then(m => m.AuthModule) },
                ]
            },
            // {
            //     path: '', redirectTo: 'auth', pathMatch: 'full'
            // },
            {
                path: 'main', component: AppLayoutComponent,
                children: [
                    { path: 'dashboard', loadChildren: () => import('./components/dashboard/dashboard.module').then(m => m.DashboardModule) },
                    { path: 'uikit', loadChildren: () => import('./components/uikit/uikit.module').then(m => m.UikitModule) },
                    { path: 'utilities', loadChildren: () => import('./components/utilities/utilities.module').then(m => m.UtilitiesModule) },
                    { path: 'documentation', loadChildren: () => import('./components/documentation/documentation.module').then(m => m.DocumentationModule) },
                    { path: 'blocks', loadChildren: () => import('./components/primeblocks/primeblocks.module').then(m => m.PrimeBlocksModule) },
                    { path: 'pages', loadChildren: () => import('./components/pages/pages.module').then(m => m.PagesModule) },
                    { path: 'company', loadChildren: () => import('./components/company/company.module').then(m => m.CompanyModule) },
                    { path: 'sucursal', loadChildren: () => import('./components/sucursal/sucursal.module').then(m => m.SucursalModule) },
                    { path: 'access-profile', loadChildren: () => import('./components/access-profile/access-profile.module').then(m => m.AccessProfileModule) },
                    { path: 'user', loadChildren: () => import('./components/user/user.module').then(m => m.UserModule) },
                    { path: 'supplier', loadChildren: () => import('./components/supplier/supplier.module').then(m => m.SupplierModule) },
                    { path: 'customer', loadChildren: () => import('./components/customer/customer.module').then(m => m.CustomerModule) },
                    { path: 'category', loadChildren: () => import('./components/category/category.module').then(m => m.CategoryModule) },
                    { path: 'product', loadChildren: () => import('./components/product/product.module').then(m => m.ProductModule) },
                    { path: 'voucher', loadChildren: () => import('./components/voucher-configuration/voucher-configuration.module').then(m => m.VoucherConfigurationModule) },
                    { path: 'purchase', loadChildren: () => import('./components/purchase/purchase.module').then(m => m.PurchaseModule) },
                    { path: 'sale', loadChildren: () => import('./components/sale/sale.module').then(m => m.SaleModule) },
                    { path: 'accounts-receivable', loadChildren: () => import('./components/accounts-receivable/accounts-receivable.module').then(m => m.AccountsReceivableModule) },
                    { path: 'cash-register', loadChildren: () => import('./components/cash-register/cash-register.module').then(m => m.CashRegisterModule) },
                    { path: 'sale-station', loadChildren: () => import('./components/sale-station/sale-station.module').then(m => m.SaleStationModule) },
                    { path: 'unit-code', loadChildren: () => import('./components/unit-code/unit-code.module').then(m => m.UnitCodeModule) },
                    { path: 'payment-type', loadChildren: () => import('./components/payment-type/payment-type.module').then(m => m.PaymentTypeModule) },
                    { path: 'brand', loadChildren: () => import('./components/brand/brand.module').then(m => m.BrandModule) },
                    { path: 'inventory', loadChildren: () => import('./components/inventory/inventory.module').then(m => m.InventoryModule) },
                    { path: 'inventory-adjusment', loadChildren: () => import('./components/inventory-adjusment/inventory-adjusment.module').then(m => m.InventoryAdjusmentModule) },
                    { path: 'inventory-transfer', loadChildren: () => import('./components/inventory-transfer/inventory-transfer.module').then(m => m.InventoryTransferModule) },

                ],
            },
            { path: 'auth', loadChildren: () => import('./components/auth/auth.module').then(m => m.AuthModule) },
            { path: 'landing', loadChildren: () => import('./components/landing/landing.module').then(m => m.LandingModule) },
            { path: 'pages/notfound', component: NotfoundComponent },
            { path: '**', redirectTo: 'pages/notfound' },
        ], { scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' })
    ],
    exports: [RouterModule]
})
export class AppRoutingModule {
}
