import { FileCard, RowActionsMenu } from '@codehyve/easyui';
import { FileTextIcon, FolderIcon, ImageIcon } from 'lucide-react';

const Demo = () => {
    const menu = (
        <RowActionsMenu
            label="Actions"
            items={[
                { label: 'Rename…', onSelect() {} },
                { label: 'Delete…', destructive: true, separator: true, onSelect() {} },
            ]}
        />
    );
    return (
        <div className="grid grid-cols-3 gap-4">
            <FileCard
                name="Brand"
                about="12 files"
                href="#brand"
                preview={<FolderIcon strokeWidth={1.25} />}
                actions={menu}
            />
            <FileCard
                name="price-list-2026.pdf"
                about="PDF · 184 KB"
                href="#pdf"
                preview={<FileTextIcon strokeWidth={1.25} />}
                actions={menu}
                selected
            />
            <FileCard
                name="team-photo.jpg"
                about="JPG · 2.1 MB"
                href="#jpg"
                preview={<ImageIcon strokeWidth={1.25} />}
                actions={menu}
            />
        </div>
    );
};

export default Demo;
