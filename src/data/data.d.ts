declare module 'data' {
    export const TimeTrackerData: {
        Daily: Array<{
            name: string;
            time: string;
            yesterday: string;
            icon: string;
            bgcolor: string;
        }>;
        Weekly: Array<{
            name: string;
            time: string;
            yesterday: string;
            icon: string;
            bgcolor: string;
        }>;
        Monthly: Array<{
            name: string;
            time: string;
            yesterday: string;
            icon: string;
            bgcolor: string;
        }>;
    };
}