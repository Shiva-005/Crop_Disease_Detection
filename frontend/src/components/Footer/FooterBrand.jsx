import { Leaf } from 'lucide-react';

const FooterBrand = () => (
    <div>
        <div className="flex items-center space-x-2 mb-4">
            <Leaf className="w-8 h-8" />
            <span className="text-xl font-bold">Phyto Cure</span>
        </div>
        <p className="text-green-200">Protecting plants with AI-powered diagnostics</p>
    </div>
);

export default FooterBrand;
