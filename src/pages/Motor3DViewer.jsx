import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const Motor3DViewer = () => {
    const iframeRef = useRef(null);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-slate-50 pt-16"
        >
            {/* Full-screen iframe for 3D viewer */}
            <div className="w-full h-screen">
                <iframe
                    ref={iframeRef}
                    src="/src/pages/motor 3d/index.html"
                    title="3D Motor Viewer"
                    className="w-full h-full border-0"
                    style={{ display: 'block' }}
                />
            </div>
        </motion.div>
    );
};

export default Motor3DViewer;
