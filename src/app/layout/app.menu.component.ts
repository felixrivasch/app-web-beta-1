import { OnInit } from '@angular/core';
import { Component } from '@angular/core';
import { LayoutService } from './service/app.layout.service';

@Component({
    selector: 'app-menu',
    templateUrl: './app.menu.component.html'
})
export class AppMenuComponent implements OnInit {

    model: any[] = [];

    constructor(public layoutService: LayoutService) { }

    ngOnInit() {
        this.model = [
            {
                label: 'Super Usuario', icon: 'fa fa-unlock-alt',
                items: [
                    { label: 'Empresas', icon: 'pi pi-building', routerLink: ['/main/company'], rol: ['SUPER_USUARIO','EMPRESA_VER'] },
                ],
                rol: ['SUPER_USUARIO']
            },
            {
                label: 'Dashboard',
                items: [
                    { label: 'Dashboard', icon: 'pi pi-fw pi-chart-pie', routerLink: ['/main/dashboard'],  rol: ['SUPER_USUARIO', 'DASHBOARD_VER']}
                ]
            },
            {
                label: 'Administración',
                items: [
                    { label: 'Sucursal', icon: 'pi pi-fw pi-home', routerLink: ['/main/sucursal'], rol: ['SUPER_USUARIO', 'SUCURSAL_VER'] },
                    { label: 'Usuarios', icon: 'pi pi-fw pi-users', routerLink: ['/main/user'], rol: ['SUPER_USUARIO', 'USUARIOS_VER'] },
                    { label: 'Perfil de acceso', icon: 'pi pi-fw pi-unlock', routerLink: ['/main/access-profile'], rol: ['SUPER_USUARIO', 'PERFIL_ACCESO_VER']},
                    { label: 'Comprobantes', icon: 'pi pi-fw pi-ticket', routerLink: ['/main/voucher'], rol: ['SUPER_USUARIO', 'COMPROBANTE_VER'] },
                    { label: 'Estacion de venta', icon: 'pi pi-fw pi-desktop', routerLink: ['/main/sale-station'], rol: ['SUPER_USUARIO', 'ESTACION_VENTA_VER'] },
                    { label: 'Unidades de medida', icon: 'pi pi-fw pi-pound', routerLink: ['/main/unit-code'], rol: ['SUPER_USUARIO', 'ESTACION_VENTA_VER'] },
                    { label: 'Metodos de pago', icon: 'pi pi-fw pi-wallet', routerLink: ['/main/payment-type'], rol: ['SUPER_USUARIO', 'ESTACION_VENTA_VER'] },
                    {
                        label: 'Productos', icon: 'pi pi-fw pi-list',
                        items: [
                            {
                                label: 'Articulos',
                                icon: 'pi pi-fw pi-apple',
                                routerLink: ['/main/product'],
                                rol: ['SUPER_USUARIO', 'PRODUCTOS_VER']
                            },
                            {
                                label: 'Categorías',
                                icon: 'pi pi-fw pi-box',
                                routerLink: ['/main/category'],
                                rol: ['SUPER_USUARIO', 'CATEGORIAS_VER']
                            },
                            {
                                label: 'Marcas',
                                icon: 'pi pi-fw pi-tags',
                                routerLink: ['/main/brand'],
                                rol: ['SUPER_USUARIO', 'MARCAS_VER']
                            }
                        ],
                        rol: ['SUPER_USUARIO', 'PRODUCTOS_VER', 'CATEGORIAS_VER', 'MARCAS_VER']
                    },
                    { label: 'Proveedores', icon: 'pi pi-fw pi-briefcase', routerLink: ['/main/supplier'], rol: ['SUPER_USUARIO', 'PROVEEDOR_VER'] },
                    { label: 'Clientes', icon: 'pi pi-fw pi-id-card', routerLink: ['/main/customer'], rol: ['SUPER_USUARIO', 'CLIENTE_VER'] },
                ]
            },
            {
                label: 'Operaciones',
                items: [
                    { label: 'Compras', icon: 'pi pi-fw pi-shopping-cart', routerLink: ['/main/purchase'], badge: 'NEW' },
                    { label: 'Ventas', icon: 'pi pi-fw pi-chart-line', routerLink: ['/main/sale'], badge: 'NEW' },
                    { label: 'Caja', icon: 'pi pi-fw pi-money-bill', routerLink: ['/main/cash-register'], badge: 'NEW' },
                    {
                        label: 'Inventario',
                        icon: 'pi pi-fw pi-list',
                        rol: ['SUPER_USUARIO', 'INVENTARIO_VER', 'INVENTARIO_AJUSTAR', 'INVENTARIO_TRASLADAR'],
                        items: [
                            {
                                label: 'Inventario de productos',
                                icon: 'pi pi-fw pi-book',
                                routerLink: ['/main/inventory'],
                                rol: ['SUPER_USUARIO', 'INVENTARIO_VER']
                            },
                            {
                                label: 'Lotes y series',
                                icon: 'pi pi-fw pi-box',
                                routerLink: ['/inventario/lotes'],
                                rol: ['SUPER_USUARIO', 'INVENTARIO_VER']
                            },
                            {
                                label: 'Ajustes de inventario',
                                icon: 'pi pi-fw pi-cog',
                                routerLink: ['/main/inventory-adjusment'],
                                rol: ['SUPER_USUARIO', 'INVENTARIO_AJUSTAR']
                            },
                            {
                                label: 'Traslados de inventario',
                                icon: 'pi pi-fw pi-arrows-h',
                                routerLink: ['/inventario-traslados'],
                                rol: ['SUPER_USUARIO', 'INVENTARIO_TRASLADAR']
                            }
                        ],
                    },
                ]
            },
            {
                label: 'UI Components',
                items: [
                    { label: 'Form Layout', icon: 'pi pi-fw pi-id-card', routerLink: ['/main/uikit/formlayout'] },
                    { label: 'Input', icon: 'pi pi-fw pi-check-square', routerLink: ['/main/uikit/input'] },
                    { label: 'Float Label', icon: 'pi pi-fw pi-bookmark', routerLink: ['/main/uikit/floatlabel'] },
                    { label: 'Invalid State', icon: 'pi pi-fw pi-exclamation-circle', routerLink: ['/main/uikit/invalidstate'] },
                    { label: 'Button', icon: 'pi pi-fw pi-mobile', routerLink: ['/main/uikit/button'], class: 'rotated-icon' },
                    { label: 'Table', icon: 'pi pi-fw pi-table', routerLink: ['/main/uikit/table'] },
                    { label: 'List', icon: 'pi pi-fw pi-list', routerLink: ['/main/uikit/list'] },
                    { label: 'Tree', icon: 'pi pi-fw pi-share-alt', routerLink: ['/main/uikit/tree'] },
                    { label: 'Panel', icon: 'pi pi-fw pi-tablet', routerLink: ['/main/uikit/panel'] },
                    { label: 'Overlay', icon: 'pi pi-fw pi-clone', routerLink: ['/main/uikit/overlay'] },
                    { label: 'Media', icon: 'pi pi-fw pi-image', routerLink: ['/main/uikit/media'] },
                    { label: 'Menu', icon: 'pi pi-fw pi-bars', routerLink: ['/main/uikit/menu'], preventExact: true },
                    { label: 'Message', icon: 'pi pi-fw pi-comment', routerLink: ['/main/uikit/message'] },
                    { label: 'File', icon: 'pi pi-fw pi-file', routerLink: ['/main/uikit/file'] },
                    { label: 'Chart', icon: 'pi pi-fw pi-chart-bar', routerLink: ['/main/uikit/charts'] },
                    { label: 'Misc', icon: 'pi pi-fw pi-circle', routerLink: ['/main/uikit/misc'] }
                ]
            },
            {
                label: 'Prime Blocks',
                items: [
                    { label: 'Free Blocks', icon: 'pi pi-fw pi-eye', routerLink: ['/blocks'], badge: 'NEW' },
                    { label: 'All Blocks', icon: 'pi pi-fw pi-globe', url: ['https://www.primefaces.org/primeblocks-ng'], target: '_blank' },
                ]
            },
            {
                label: 'Utilities',
                items: [
                    { label: 'PrimeIcons', icon: 'pi pi-fw pi-prime', routerLink: ['/main/utilities/icons'] },
                    { label: 'PrimeFlex', icon: 'pi pi-fw pi-desktop', url: ['https://www.primefaces.org/primeflex/'], target: '_blank' },
                ]
            },
            {
                label: 'Pages',
                icon: 'pi pi-fw pi-briefcase',
                routerLink: ['/pages'],
                items: [
                    {
                        label: 'Landing',
                        icon: 'pi pi-fw pi-globe',
                        routerLink: ['/landing']
                    },
                    {
                        label: 'Auth',
                        icon: 'pi pi-fw pi-user',
                        items: [
                            {
                                label: 'Login',
                                icon: 'pi pi-fw pi-sign-in',
                                routerLink: ['/auth/login']
                            },
                            {
                                label: 'Error',
                                icon: 'pi pi-fw pi-times-circle',
                                routerLink: ['/auth/error']
                            },
                            {
                                label: 'Access Denied',
                                icon: 'pi pi-fw pi-lock',
                                routerLink: ['/auth/access']
                            }
                        ]
                    },
                    {
                        label: 'Crud',
                        icon: 'pi pi-fw pi-pencil',
                        routerLink: ['/pages/crud']
                    },
                    {
                        label: 'Timeline',
                        icon: 'pi pi-fw pi-calendar',
                        routerLink: ['/pages/timeline']
                    },
                    {
                        label: 'Not Found',
                        icon: 'pi pi-fw pi-exclamation-circle',
                        routerLink: ['/pages/notfound']
                    },
                    {
                        label: 'Empty',
                        icon: 'pi pi-fw pi-circle-off',
                        routerLink: ['/pages/empty']
                    },
                ]
            },
            {
                label: 'Hierarchy',
                items: [
                    {
                        label: 'Submenu 1', icon: 'pi pi-fw pi-bookmark',
                        items: [
                            {
                                label: 'Submenu 1.1', icon: 'pi pi-fw pi-bookmark',
                                items: [
                                    { label: 'Submenu 1.1.1', icon: 'pi pi-fw pi-bookmark' },
                                    { label: 'Submenu 1.1.2', icon: 'pi pi-fw pi-bookmark' },
                                    { label: 'Submenu 1.1.3', icon: 'pi pi-fw pi-bookmark' },
                                ]
                            },
                            {
                                label: 'Submenu 1.2', icon: 'pi pi-fw pi-bookmark',
                                items: [
                                    { label: 'Submenu 1.2.1', icon: 'pi pi-fw pi-bookmark' }
                                ]
                            },
                        ]
                    },
                    {
                        label: 'Submenu 2', icon: 'pi pi-fw pi-bookmark',
                        items: [
                            {
                                label: 'Submenu 2.1', icon: 'pi pi-fw pi-bookmark',
                                items: [
                                    { label: 'Submenu 2.1.1', icon: 'pi pi-fw pi-bookmark' },
                                    { label: 'Submenu 2.1.2', icon: 'pi pi-fw pi-bookmark' },
                                ]
                            },
                            {
                                label: 'Submenu 2.2', icon: 'pi pi-fw pi-bookmark',
                                items: [
                                    { label: 'Submenu 2.2.1', icon: 'pi pi-fw pi-bookmark' },
                                ]
                            },
                        ]
                    }
                ]
            },
            {
                label: 'Get Started',
                items: [
                    {
                        label: 'Documentation', icon: 'pi pi-fw pi-question', routerLink: ['/documentation']
                    },
                    {
                        label: 'View Source', icon: 'pi pi-fw pi-search', url: ['https://github.com/primefaces/sakai-ng'], target: '_blank'
                    }
                ]
            }
        ];
    }
}
