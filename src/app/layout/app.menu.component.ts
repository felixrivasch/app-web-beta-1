import { OnInit } from '@angular/core';
import { Component } from '@angular/core';

@Component({
    selector: 'app-menu',
    templateUrl: './app.menu.component.html'
})
export class AppMenuComponent implements OnInit {

    model: any[] = [];
    user: any;
    ngOnInit() {
        const tkn = localStorage.getItem('user');
        this.user = JSON.parse(tkn)['user'];
        this.buildMenu();
    }

    buildMenu(){
        this.model = [
            {
                label: 'Dashboards',
                icon: 'pi pi-home',
                visible: false,
                items: [
                    { label: 'Dashboard', icon: 'pi pi-fw pi-chart-pie', routerLink: ['/main/dashboard'],  rol: ['SUPER_USUARIO', 'DASHBOARD_VER'], visible: false,}

                ]
            },
            {
                label: 'Super Usuario',
                icon: 'pi pi-verified',
                visible: false,
                items: [
                    { label: 'Empresas', icon: 'pi pi-building', routerLink: ['/main/company'], rol: ['SUPER_USUARIO','EMPRESA_VER'], visible: false },
                    { label: 'Unidades de medida', icon: 'pi pi-fw pi-pound', routerLink: ['/main/unit-code'], rol: ['SUPER_USUARIO', 'UNIDAD_MEDIDA_VER'], visible: false },

                ],
                rol: ['SUPER_USUARIO']
            },
            {
                label: 'Administración',
                visible: false,
                icon: 'pi pi-server',
                items: [
                    { label: 'Sucursal', icon: 'pi pi-fw pi-home', routerLink: ['/main/sucursal'], rol: ['SUPER_USUARIO', 'SUCURSAL_VER'] ,visible: false,},
                    { label: 'Usuarios', icon: 'pi pi-fw pi-users', routerLink: ['/main/user'], rol: ['SUPER_USUARIO', 'USUARIOS_VER'], visible: false, },
                    { label: 'Perfil de acceso', icon: 'pi pi-fw pi-unlock', routerLink: ['/main/access-profile'], rol: ['SUPER_USUARIO', 'PERFIL_ACCESO_VER'], visible: false,},
                    { label: 'Comprobantes', icon: 'pi pi-fw pi-ticket', routerLink: ['/main/voucher'], rol: ['SUPER_USUARIO', 'COMPROBANTE_VER'], visible: false, },
                    { label: 'Estacion de venta', icon: 'pi pi-fw pi-desktop', routerLink: ['/main/sale-station'], rol: ['SUPER_USUARIO', 'ESTACION_VENTA_VER'], visible: false, },
                    // { label: 'Metodos de pago', icon: 'pi pi-fw pi-wallet', routerLink: ['/main/payment-type'], rol: ['SUPER_USUARIO', 'ESTACION_VENTA_VER'], visible: false, },
                    {
                        label: 'Productos', icon: 'pi pi-fw pi-list',
                        visible: false,
                        items: [
                            {
                                label: 'Articulos',
                                icon: 'pi pi-fw pi-apple',
                                routerLink: ['/main/product'],
                                rol: ['SUPER_USUARIO', 'PRODUCTO_VER'],
                                visible: false,
                            },
                            {
                                label: 'Categorías',
                                icon: 'pi pi-fw pi-box',
                                routerLink: ['/main/category'],
                                rol: ['SUPER_USUARIO', 'CATEGORIA_VER'],
                                visible: false,
                            },
                            {
                                label: 'Marcas',
                                icon: 'pi pi-fw pi-tags',
                                routerLink: ['/main/brand'],
                                rol: ['SUPER_USUARIO', 'MARCA_VER'],
                                visible: false,
                            }
                        ],
                        rol: ['SUPER_USUARIO', 'PRODUCTO_VER', 'CATEGORIA_VER', 'MARCA_VER']
                    },
                    { label: 'Proveedores', icon: 'pi pi-fw pi-briefcase', routerLink: ['/main/supplier'], rol: ['SUPER_USUARIO', 'PROVEEDOR_VER'], visible: false },
                    { label: 'Clientes', icon: 'pi pi-fw pi-id-card', routerLink: ['/main/customer'], rol: ['SUPER_USUARIO', 'CLIENTE_VER'], visible: false },
                ]
            },
            {
                label: 'Operaciones',
                icon: 'pi pi-sliders-h',
                visible: false,
                items: [
                    { 
                        label: 'Gastos', icon: 'pi pi-fw pi-calculator', rol: ['SUPER_USUARIO', 'GASTO_VER'], visible: false,
                        items: [
                            { label: 'Recursos', icon: 'pi pi-fw pi pi-image', routerLink: ['/main/spent/resource'], rol: ['SUPER_USUARIO', 'PRODUCTO_VER'], visible: false },
                            { label: 'Ver Gastos', icon: 'pi pi-fw pi-book', routerLink: ['/main/spent/show-spent'], rol: ['SUPER_USUARIO', 'GASTO_VER'], visible: false },
                            { label: 'Registrar Gasto', icon: 'pi pi-fw pi pi-cart-plus', routerLink: ['/main/spent/register-spent'], rol: ['SUPER_USUARIO', 'GASTO_CREAR'], visible: false },
                        ]
                    },
                    { 
                        label: 'Compras', icon: 'pi pi-fw pi-shopping-cart', rol: ['SUPER_USUARIO', 'COMPRA_VER'], visible: false,
                        items: [
                            { label: 'Ver Compras', icon: 'pi pi-fw pi-book', routerLink: ['/main/purchase/show-purchase'], rol: ['SUPER_USUARIO', 'COMPRA_VER'], visible: false },
                            { label: 'Registrar Compra', icon: 'pi pi-fw pi pi-cart-plus', routerLink: ['/main/purchase/register-purchase'], rol: ['SUPER_USUARIO', 'COMPRA_CREAR'], visible: false },
                        ]
                    },
                    { 
                        label: 'Ventas', icon: 'pi pi-fw pi-chart-line', rol: ['SUPER_USUARIO', 'VENTA_VER'], visible: false,
                        items: [
                            { label: 'Ver Ventas', icon: 'pi pi-fw pi-book', routerLink: ['/main/sale/show-sale'], rol: ['SUPER_USUARIO', 'VENTA_VER'], visible: false },
                            { label: 'Registrar Venta', icon: 'pi pi-fw pi pi-cart-plus', routerLink: ['/main/sale/register-sale'], rol: ['SUPER_USUARIO', 'VENTA_CREAR'], visible: false },
                        ]
                    },
                    { label: 'Cuentas por pagar', icon: 'pi pi-fw pi-wallet', routerLink: ['/main/accounts-payable'], rol: ['SUPER_USUARIO', 'CUENTAS_COBRAR_VER'], visible: false, },
                    { label: 'Cuentas por cobrar', icon: 'pi pi-fw pi-credit-card', routerLink: ['/main/accounts-receivable'], rol: ['SUPER_USUARIO', 'CUENTAS_COBRAR_VER'], visible: false, },
                    { label: 'Caja', icon: 'pi pi-fw pi-money-bill', routerLink: ['/main/cash-register'], rol: ['SUPER_USUARIO', 'CAJA_VER'], visible: false, },
                    {
                        label: 'Inventario',
                        icon: 'pi pi-fw pi-list',
                        rol: ['SUPER_USUARIO', 'INVENTARIO_VER', 'AJUSTE_INVENTARIO_VER', 'TRANSFERENCIA_INVENTARIO_VER'],
                        visible: false,
                        items: [
                            {
                                label: 'Inventario de productos',
                                icon: 'pi pi-fw pi-book',
                                routerLink: ['/main/inventory'],
                                rol: ['SUPER_USUARIO', 'INVENTARIO_VER'],
                                visible: false,
                            },
                            // {
                            //     label: 'Lotes y series',
                            //     icon: 'pi pi-fw pi-box',
                            //     routerLink: ['/inventario/lotes'],
                            //     rol: ['SUPER_USUARIO', 'INVENTARIO_VER'],
                            //     visible: false,
                            // },
                            {
                                label: 'Ajustes de inventario',
                                icon: 'pi pi-fw pi-cog',
                                routerLink: ['/main/inventory-adjusment'],
                                rol: ['SUPER_USUARIO', 'AJUSTE_INVENTARIO_VER'],
                                visible: false,
                            },
                            // {
                            //     label: 'Traslados de inventario',
                            //     icon: 'pi pi-fw pi-arrows-h',
                            //     routerLink: ['/main/inventory-transfer'],
                            //     rol: ['SUPER_USUARIO', 'TRANSFERENCIA_INVENTARIO_VER'],
                            //     visible: false,
                            // }
                        ],
                    },
                ]
            },
        ];
        this.loadMenu(this.model);
    }

    loadMenu(menu: any[]) {
        let autorities = this.user.authorities.map((aut:any) => aut.authority);
        menu.forEach(it => {
            it.items.forEach( (op:any) => {
                const auths = autorities.filter((rol:any) => op.rol.includes(rol))
                if (auths.length > 0) op.visible = true;

                op.items?.forEach((iop:any) => {
                    const auths2 = autorities.filter((rol:any) => iop.rol.includes(rol));
                    if (auths2.length > 0) iop.visible = true;
                })
            });
            let option = it.items.filter((op:any) => op.visible);
            it.visible = option.length > 0;
        });
    }
}
