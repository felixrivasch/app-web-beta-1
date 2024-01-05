import {NgModule} from '@angular/core';
import {ExtraOptions, RouterModule, Routes} from '@angular/router';
import {AppLayoutComponent} from './layout/app.layout.component';

const routerOptions: ExtraOptions = {
    anchorScrolling: 'enabled'
};

const routes: Routes = [
    { path: 'auth', loadChildren: () => import('./components/auth/auth.module').then(m => m.AuthModule) },
    {
        path: 'main', component: AppLayoutComponent,
        children: [
            { path: 'dashboard', loadChildren: () => import('./components/dashboard/dashboard.module').then(m => m.DashboardModule) },
            { path: 'company', loadChildren: () => import('./components/company/company.module').then(m => m.CompanyModule) },
            { path: 'sucursal', loadChildren: () => import('./components/sucursal/sucursal.module').then(m => m.SucursalModule) },
            { path: 'access-profile', loadChildren: () => import('./components/access-profile/access-profile.module').then(m => m.AccessProfileModule) },
            { path: 'user', loadChildren: () => import('./components/user/user.module').then(m => m.UserModule) },
            { path: 'account', loadChildren: () => import('./components/account/account.module').then(m => m.AccountModule) },
            { path: 'supplier', loadChildren: () => import('./components/supplier/supplier.module').then(m => m.SupplierModule) },
            { path: 'customer', loadChildren: () => import('./components/customer/customer.module').then(m => m.CustomerModule) },
            { path: 'category', loadChildren: () => import('./components/category/category.module').then(m => m.CategoryModule) },
            { path: 'product', loadChildren: () => import('./components/product/product.module').then(m => m.ProductModule) },
            { path: 'voucher', loadChildren: () => import('./components/voucher-configuration/voucher-configuration.module').then(m => m.VoucherConfigurationModule) },
            { path: 'spent', loadChildren: () => import('./components/spent/spent.module').then(m => m.SpentModule) },
            { path: 'purchase', loadChildren: () => import('./components/purchase/purchase.module').then(m => m.PurchaseModule) },
            { path: 'sale', loadChildren: () => import('./components/sale/sale.module').then(m => m.SaleModule) },
            { path: 'accounts-payable', loadChildren: () => import('./components/accounts-payable/accounts-payable.module').then(m => m.AccountsPayableModule) },
            { path: 'accounts-receivable', loadChildren: () => import('./components/accounts-receivable/accounts-receivable.module').then(m => m.AccountsReceivableModule) },
            { path: 'cash-register', loadChildren: () => import('./components/cash-register/cash-register.module').then(m => m.CashRegisterModule) },
            { path: 'sale-station', loadChildren: () => import('./components/sale-station/sale-station.module').then(m => m.SaleStationModule) },
            { path: 'unit-code', loadChildren: () => import('./components/unit-code/unit-code.module').then(m => m.UnitCodeModule) },
            { path: 'payment-type', loadChildren: () => import('./components/payment-type/payment-type.module').then(m => m.PaymentTypeModule) },
            { path: 'brand', loadChildren: () => import('./components/brand/brand.module').then(m => m.BrandModule) },
            { path: 'inventory', loadChildren: () => import('./components/inventory/inventory.module').then(m => m.InventoryModule) },
            { path: 'inventory-adjusment', loadChildren: () => import('./components/inventory-adjusment/inventory-adjusment.module').then(m => m.InventoryAdjusmentModule) },
            { path: 'inventory-transfer', loadChildren: () => import('./components/inventory-transfer/inventory-transfer.module').then(m => m.InventoryTransferModule) },
        ]
    },
    { path: 'notfound', loadChildren: () => import('./components/notfound/notfound.module').then(m => m.NotfoundModule) },
    { path: '', redirectTo: 'auth', pathMatch: 'full' },
    { path: '**', redirectTo: '/notfound' },
];

@NgModule({
    imports: [RouterModule.forRoot(routes, routerOptions)],
    exports: [RouterModule]
})
export class AppRoutingModule { }
