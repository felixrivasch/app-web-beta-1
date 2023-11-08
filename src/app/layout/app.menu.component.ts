import { OnInit } from '@angular/core';
import { Component } from '@angular/core';

@Component({
    selector: 'app-menu',
    templateUrl: './app.menu.component.html'
})
export class AppMenuComponent implements OnInit {

    model: any[] = [];

    ngOnInit() {
        this.model = [
            {
                label: 'Dashboards',
                icon: 'pi pi-home',
                items: [
                    {
                        label: 'E-Commerce',
                        icon: 'pi pi-fw pi-home',
                        routerLink: ['/main']
                    },
                    {
                        label: 'Banking',
                        icon: 'pi pi-fw pi-image',
                        routerLink: ['/main/dashboard-banking']
                    },
                    { label: 'Dashboard', icon: 'pi pi-fw pi-chart-pie', routerLink: ['/main/dashboard'],  rol: ['SUPER_USUARIO', 'DASHBOARD_VER'], visible: true,}

                ]
            },
            {
                label: 'Super Usuario', icon: 'fa fa-unlock-alt',
                visible: true,
                items: [
                    { label: 'Empresas', icon: 'pi pi-building', routerLink: ['/main/company'], rol: ['SUPER_USUARIO','EMPRESA_VER'], visible: true },
                    { label: 'Unidades de medida', icon: 'pi pi-fw pi-pound', routerLink: ['/main/unit-code'], rol: ['SUPER_USUARIO', 'ESTACION_VENTA_VER'], visible: true },

                ],
                rol: ['SUPER_USUARIO']
            },
            {
                label: 'Administración',
                visible: true,
                icon: 'pi pi-home',
                items: [
                    { label: 'Configuración', icon: 'pi pi-fw pi-cog', routerLink: ['/main/setting'], rol: ['SUPER_USUARIO', 'SUCURSAL_VER'] ,visible: true,},
                    { label: 'Sucursal', icon: 'pi pi-fw pi-home', routerLink: ['/main/sucursal'], rol: ['SUPER_USUARIO', 'SUCURSAL_VER'] ,visible: true,},
                    { label: 'Usuarios', icon: 'pi pi-fw pi-users', routerLink: ['/main/user'], rol: ['SUPER_USUARIO', 'USUARIOS_VER'], visible: true, },
                    { label: 'Perfil de acceso', icon: 'pi pi-fw pi-unlock', routerLink: ['/main/access-profile'], rol: ['SUPER_USUARIO', 'PERFIL_ACCESO_VER'], visible: true,},
                    { label: 'Comprobantes', icon: 'pi pi-fw pi-ticket', routerLink: ['/main/voucher'], rol: ['SUPER_USUARIO', 'COMPROBANTE_VER'], visible: true, },
                    { label: 'Estacion de venta', icon: 'pi pi-fw pi-desktop', routerLink: ['/main/sale-station'], rol: ['SUPER_USUARIO', 'ESTACION_VENTA_VER'], visible: true, },
                    // { label: 'Metodos de pago', icon: 'pi pi-fw pi-wallet', routerLink: ['/main/payment-type'], rol: ['SUPER_USUARIO', 'ESTACION_VENTA_VER'], visible: false, },
                    {
                        label: 'Productos', icon: 'pi pi-fw pi-list',
                        visible: true,
                        items: [
                            {
                                label: 'Articulos',
                                icon: 'pi pi-fw pi-apple',
                                routerLink: ['/main/product'],
                                rol: ['SUPER_USUARIO', 'PRODUCTO_VER'],
                                visible: true,
                            },
                            {
                                label: 'Categorías',
                                icon: 'pi pi-fw pi-box',
                                routerLink: ['/main/category'],
                                rol: ['SUPER_USUARIO', 'CATEGORIA_VER'],
                                visible: true,
                            },
                            {
                                label: 'Marcas',
                                icon: 'pi pi-fw pi-tags',
                                routerLink: ['/main/brand'],
                                rol: ['SUPER_USUARIO', 'MARCA_VER'],
                                visible: true,
                            }
                        ],
                        rol: ['SUPER_USUARIO', 'PRODUCTO_VER', 'CATEGORIA_VER', 'MARCA_VER']
                    },
                    { label: 'Proveedores', icon: 'pi pi-fw pi-briefcase', routerLink: ['/main/supplier'], rol: ['SUPER_USUARIO', 'PROVEEDOR_VER'], visible: true },
                    { label: 'Clientes', icon: 'pi pi-fw pi-id-card', routerLink: ['/main/customer'], rol: ['SUPER_USUARIO', 'CLIENTE_VER'], visible: true },
                ]
            },
            {
                label: 'Operaciones',
                visible: true,
                items: [
                    { label: 'Compras', icon: 'pi pi-fw pi-shopping-cart', routerLink: ['/main/purchase'], rol: ['SUPER_USUARIO', 'COMPRA_VER'], visible: true, },
                    { label: 'Ventas', icon: 'pi pi-fw pi-chart-line', routerLink: ['/main/sale'], rol: ['SUPER_USUARIO', 'VENTA_VER'], visible: true, },
                    { label: 'Cuentas por cobrar', icon: 'pi pi-fw pi-credit-card', routerLink: ['/main/accounts-receivable'], rol: ['SUPER_USUARIO', 'VENTA_VER'], visible: true, },
                    { label: 'Caja', icon: 'pi pi-fw pi-money-bill', routerLink: ['/main/cash-register'], rol: ['SUPER_USUARIO', 'CAJA_VER'], visible: true, },
                    {
                        label: 'Inventario',
                        icon: 'pi pi-fw pi-list',
                        rol: ['SUPER_USUARIO', 'INVENTARIO_VER', 'AJUSTE_INVENTARIO_VER', 'TRANSFERENCIA_INVENTARIO_VER'],
                        visible: true,
                        items: [
                            {
                                label: 'Inventario de productos',
                                icon: 'pi pi-fw pi-book',
                                routerLink: ['/main/inventory'],
                                rol: ['SUPER_USUARIO', 'INVENTARIO_VER'],
                                visible: true,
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
                                visible: true,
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
            {
                label: 'Apps',
                icon: 'pi pi-th-large',
                items: [
                    {
                        label: 'Blog',
                        icon: 'pi pi-fw pi-comment',
                        items: [
                            {
                                label: 'List',
                                icon: 'pi pi-fw pi-image',
                                routerLink: ['/main/apps/blog/list']
                            },
                            {
                                label: 'Detail',
                                icon: 'pi pi-fw pi-list',
                                routerLink: ['/main/apps/blog/detail']
                            },
                            {
                                label: 'Edit',
                                icon: 'pi pi-fw pi-pencil',
                                routerLink: ['/main/apps/blog/edit']
                            }
                        ]
                    },
                    {
                        label: 'Calendar',
                        icon: 'pi pi-fw pi-calendar',
                        routerLink: ['/main/apps/calendar']
                    },
                    {
                        label: 'Chat',
                        icon: 'pi pi-fw pi-comments',
                        routerLink: ['/main/apps/chat']
                    },
                    {
                        label: 'Files',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/main/apps/files']
                    },
                    {
                        label: 'Kanban',
                        icon: 'pi pi-fw pi-sliders-v',
                        routerLink: ['/main/apps/kanban']
                    },
                    {
                        label: 'Mail',
                        icon: 'pi pi-fw pi-envelope',
                        items: [
                            {
                                label: 'Inbox',
                                icon: 'pi pi-fw pi-inbox',
                                routerLink: ['/main/apps/mail/inbox']
                            },
                            {
                                label: 'Compose',
                                icon: 'pi pi-fw pi-pencil',
                                routerLink: ['/main/apps/mail/compose']
                            },
                            {
                                label: 'Detail',
                                icon: 'pi pi-fw pi-comment',
                                routerLink: ['/main/apps/mail/detail/1000']
                            }
                        ]
                    },
                    {
                        label: 'Task List',
                        icon: 'pi pi-fw pi-check-square',
                        routerLink: ['/main/apps/tasklist']
                    }
                ]
            },
            {
                label: 'UI Kit',
                icon: 'pi pi-fw pi-star-fill',
                items: [
                    {
                        label: 'Form Layout',
                        icon: 'pi pi-fw pi-id-card',
                        routerLink: ['/main/uikit/formlayout']
                    },
                    {
                        label: 'Input',
                        icon: 'pi pi-fw pi-check-square',
                        routerLink: ['/main/uikit/input']
                    },
                    {
                        label: 'Float Label',
                        icon: 'pi pi-fw pi-bookmark',
                        routerLink: ['/main/uikit/floatlabel']
                    },
                    {
                        label: 'Invalid State',
                        icon: 'pi pi-fw pi-exclamation-circle',
                        routerLink: ['/main/uikit/invalidstate']
                    },
                    {
                        label: 'Button',
                        icon: 'pi pi-fw pi-box',
                        routerLink: ['/main/main/uikit/button']
                    },
                    {
                        label: 'Table',
                        icon: 'pi pi-fw pi-table',
                        routerLink: ['/main/uikit/table']
                    },
                    {
                        label: 'List',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/main/uikit/list']
                    },
                    {
                        label: 'Tree',
                        icon: 'pi pi-fw pi-share-alt',
                        routerLink: ['/main/uikit/tree']
                    },
                    {
                        label: 'Panel',
                        icon: 'pi pi-fw pi-tablet',
                        routerLink: ['/main/uikit/panel']
                    },
                    {
                        label: 'Overlay',
                        icon: 'pi pi-fw pi-clone',
                        routerLink: ['/main/uikit/overlay']
                    },
                    {
                        label: 'Media',
                        icon: 'pi pi-fw pi-image',
                        routerLink: ['/main/uikit/media']
                    },
                    {
                        label: 'Menu',
                        icon: 'pi pi-fw pi-bars',
                        routerLink: ['/main/uikit/menu'],
                        routerLinkActiveOptions: { paths: 'subset', queryParams: 'ignored', matrixParams: 'ignored', fragment: 'ignored' }
                    },
                    {
                        label: 'Message',
                        icon: 'pi pi-fw pi-comment',
                        routerLink: ['/main/uikit/message']
                    },
                    {
                        label: 'File',
                        icon: 'pi pi-fw pi-file',
                        routerLink: ['/main/uikit/file']
                    },
                    {
                        label: 'Chart',
                        icon: 'pi pi-fw pi-chart-bar',
                        routerLink: ['/main/uikit/charts']
                    },
                    {
                        label: 'Misc',
                        icon: 'pi pi-fw pi-circle-off',
                        routerLink: ['/main/uikit/misc']
                    }
                ]
            },
            {
                label: 'Prime Blocks',
                icon: 'pi pi-fw pi-prime',
                items: [
                    {
                        label: 'Free Blocks',
                        icon: 'pi pi-fw pi-eye',
                        routerLink: ['/main/blocks']
                    },
                    {
                        label: 'All Blocks',
                        icon: 'pi pi-fw pi-globe',
                        url: ['https://www.primefaces.org/primeblocks-ng'],
                        target: '_blank'
                    }
                ]
            },
            {
                label: 'Utilities',
                icon: 'pi pi-fw pi-compass',
                items: [
                    {
                        label: 'PrimeIcons',
                        icon: 'pi pi-fw pi-prime',
                        routerLink: ['/main/utilities/icons']
                    },
                    {
                        label: 'Colors',
                        icon: 'pi pi-fw pi-palette',
                        routerLink: ['/main/utilities/colors']
                    },
                    {
                        label: 'PrimeFlex',
                        icon: 'pi pi-fw pi-desktop',
                        url: ['https://www.primefaces.org/primeflex/'],
                        target: '_blank'
                    },
                    {
                        label: 'Figma',
                        icon: 'pi pi-fw pi-pencil',
                        url: ['https://www.figma.com/file/zQOW0XBXdCTqODzEOqwBtt/Preview-%7C-Apollo-2022?node-id=335%3A21768&t=urYI89V3PLNAZEJG-1/'],
                        target: '_blank'
                    }
                ]
            },
            {
                label: 'Pages',
                icon: 'pi pi-fw pi-briefcase',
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
                            },
                            {
                                label: 'Register',
                                icon: 'pi pi-fw pi-user-plus',
                                routerLink: ['/auth/register']
                            },
                            {
                                label: 'Forgot Password',
                                icon: 'pi pi-fw pi-question',
                                routerLink: ['/auth/forgotpassword']
                            },
                            {
                                label: 'New Password',
                                icon: 'pi pi-fw pi-cog',
                                routerLink: ['/auth/newpassword']
                            },
                            {
                                label: 'Verification',
                                icon: 'pi pi-fw pi-envelope',
                                routerLink: ['/auth/verification']
                            },
                            {
                                label: 'Lock Screen',
                                icon: 'pi pi-fw pi-eye-slash',
                                routerLink: ['/auth/lockscreen']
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
                        label: 'Invoice',
                        icon: 'pi pi-fw pi-dollar',
                        routerLink: ['/pages/invoice']
                    },
                    {
                        label: 'About Us',
                        icon: 'pi pi-fw pi-user',
                        routerLink: ['/pages/aboutus']
                    },
                    {
                        label: 'Help',
                        icon: 'pi pi-fw pi-question-circle',
                        routerLink: ['/pages/help']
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
                    {
                        label: 'FAQ',
                        icon: 'pi pi-fw pi-question',
                        routerLink: ['/pages/faq']
                    },
                    {
                        label: 'Contact Us',
                        icon: 'pi pi-fw pi-phone',
                        routerLink: ['/pages/contact']
                    }
                ]
            },
            {
                label: 'E-Commerce',
                icon: 'pi pi-fw pi-wallet',
                items: [
                    {
                        label: 'Product Overview',
                        icon: 'pi pi-fw pi-image',
                        routerLink: ['ecommerce/product-overview']
                    },
                    {
                        label: 'Product List',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['ecommerce/product-list']
                    },
                    {
                        label: 'New Product',
                        icon: 'pi pi-fw pi-plus',
                        routerLink: ['ecommerce/new-product']
                    },
                    {
                        label: 'Shopping Cart',
                        icon: 'pi pi-fw pi-shopping-cart',
                        routerLink: ['ecommerce/shopping-cart']
                    },
                    {
                        label: 'Checkout Form',
                        icon: 'pi pi-fw pi-check-square',
                        routerLink: ['ecommerce/checkout-form']
                    },
                    {
                        label: 'Order History',
                        icon: 'pi pi-fw pi-history',
                        routerLink: ['ecommerce/order-history']
                    },
                    {
                        label: 'Order Summary',
                        icon: 'pi pi-fw pi-file',
                        routerLink: ['ecommerce/order-summary']
                    }
                ]
            },
            {
                label: 'Marca',
                icon: 'pi pi-fw pi-tags',
                items: [
                    {
                        label: 'List',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['brand']
                    },
                ]
            },
            {
                label: 'User Management',
                icon: 'pi pi-fw pi-user',
                items: [
                    {
                        label: 'List',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['profile/list']
                    },
                    {
                        label: 'Create',
                        icon: 'pi pi-fw pi-plus',
                        routerLink: ['profile/create']
                    }
                ]
            },
            {
                label: 'Hierarchy',
                icon: 'pi pi-fw pi-align-left',
                items: [
                    {
                        label: 'Submenu 1',
                        icon: 'pi pi-fw pi-align-left',
                        items: [
                            {
                                label: 'Submenu 1.1',
                                icon: 'pi pi-fw pi-align-left',
                                items: [
                                    {
                                        label: 'Submenu 1.1.1',
                                        icon: 'pi pi-fw pi-align-left',
                                    },
                                    {
                                        label: 'Submenu 1.1.2',
                                        icon: 'pi pi-fw pi-align-left',
                                    },
                                    {
                                        label: 'Submenu 1.1.3',
                                        icon: 'pi pi-fw pi-align-left',
                                    }
                                ]
                            },
                            {
                                label: 'Submenu 1.2',
                                icon: 'pi pi-fw pi-align-left',
                                items: [
                                    {
                                        label: 'Submenu 1.2.1',
                                        icon: 'pi pi-fw pi-align-left',
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        label: 'Submenu 2',
                        icon: 'pi pi-fw pi-align-left',
                        items: [
                            {
                                label: 'Submenu 2.1',
                                icon: 'pi pi-fw pi-align-left',
                                items: [
                                    {
                                        label: 'Submenu 2.1.1',
                                        icon: 'pi pi-fw pi-align-left',
                                    },
                                    {
                                        label: 'Submenu 2.1.2',
                                        icon: 'pi pi-fw pi-align-left',
                                    }
                                ]
                            },
                            {
                                label: 'Submenu 2.2',
                                icon: 'pi pi-fw pi-align-left',
                                items: [
                                    {
                                        label: 'Submenu 2.2.1',
                                        icon: 'pi pi-fw pi-align-left',
                                    }
                                ]
                            }
                        ]
                    }
                ]
            },
            {
                label: 'Start',
                icon: 'pi pi-fw pi-download',
                items: [
                    {
                        label: 'Buy Now',
                        icon: 'pi pi-fw pi-shopping-cart',
                        url: ['https://www.primefaces.org/store']
                    },
                    {
                        label: 'Documentation',
                        icon: 'pi pi-fw pi-info-circle',
                        routerLink: ['/documentation']
                    }
                ]
            }
        ];
    }
}
