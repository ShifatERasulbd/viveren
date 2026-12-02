// Which screen a size chart image is shown on in the storefront.
// Keep in sync with ProductController::SIZE_CHART_DEVICES.
export const DEFAULT_SIZE_CHART_DEVICE = 'all';

export const SIZE_CHART_DEVICE_OPTIONS = [
    { value: 'all', label: 'Desktop & Mobile', shortLabel: 'Desktop & Mobile' },
    { value: 'desktop', label: 'Desktop only', shortLabel: 'Desktop' },
    { value: 'mobile', label: 'Mobile only', shortLabel: 'Mobile' },
];

export function normalizeSizeChartDevice(value) {
    return SIZE_CHART_DEVICE_OPTIONS.some((option) => option.value === value)
        ? value
        : DEFAULT_SIZE_CHART_DEVICE;
}

export function getSizeChartDeviceLabel(value) {
    const device = normalizeSizeChartDevice(value);
    return SIZE_CHART_DEVICE_OPTIONS.find((option) => option.value === device)?.shortLabel || '';
}

// Stable key for a size chart file picked in the browser but not uploaded yet.
export function getSizeChartFileKey(file) {
    return `file:${file?.name}:${file?.size}:${file?.lastModified}`;
}

export default function SizeChartDeviceSelect({ id, value, onChange, disabled = false }) {
    return (
        <div className="space-y-1">
            <label htmlFor={id} className="text-xs font-medium text-muted-foreground">
                Show on
            </label>
            <select
                id={id}
                value={normalizeSizeChartDevice(value)}
                onChange={(event) => onChange?.(event.target.value)}
                disabled={disabled}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs outline-none ring-offset-background focus-visible:ring-1 focus-visible:ring-ring"
            >
                {SIZE_CHART_DEVICE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
}
