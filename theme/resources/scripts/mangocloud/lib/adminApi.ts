import axios, { AxiosInstance } from 'axios';

function csrfToken(): string {
    return document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') ?? '';
}

const adminApi: AxiosInstance = axios.create({
    withCredentials: true,
    timeout: 30000,
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        Accept: 'application/json',
    },
});

adminApi.interceptors.request.use((request) => {
    request.headers.set('X-CSRF-TOKEN', csrfToken());

    return request;
});

export default adminApi;

export const DEMO_EDITOR_ROUTE = '/api/client/mangocloud/editor';

export const EDITOR_ROUTES = {
    editor: '/admin/mangocloud/editor',
    update: '/admin/mangocloud/editor',
    reset: '/admin/mangocloud/editor/reset',
    export: '/admin/mangocloud/editor/export',
    import: '/admin/mangocloud/editor/import',
    background: '/admin/mangocloud/editor/background',
    addons: '/admin/mangocloud/editor/addons',
    tokens: '/admin/mangocloud/appearance/tokens',
    logo: '/admin/mangocloud/appearance/logo',
    logoUpload: '/admin/mangocloud/appearance/logo/upload',
    presets: '/admin/mangocloud/appearance/presets',
    fonts: '/admin/mangocloud/interface/fonts',
} as const;
