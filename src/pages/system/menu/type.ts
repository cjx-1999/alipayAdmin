interface menu {
    menuname: string;
    path: string;
    pid: string;
    pMenuname: string;
    icon?: string;
    id: string;
    create_time: Date
    children?: menu[]
}
export type { menu }