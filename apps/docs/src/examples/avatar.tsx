import { Avatar, AvatarFallback, AvatarGroup, getInitials } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex items-center gap-4">
        {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
            <Avatar key={size} size={size}>
                <AvatarFallback>{getInitials('Maya Lindqvist')}</AvatarFallback>
            </Avatar>
        ))}
        <AvatarGroup max={3}>
            {['Maya Lindqvist', 'Jonas Weber', 'Priya Raman', 'Tom Okafor', 'Ana Costa'].map((name) => (
                <Avatar key={name}>
                    <AvatarFallback>{getInitials(name)}</AvatarFallback>
                </Avatar>
            ))}
        </AvatarGroup>
    </div>
);

export default Demo;
