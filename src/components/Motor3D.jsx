import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const Motor3D = () => {
    const containerRef = useRef(null);
    const [animationState, setAnimationState] = useState({
        currentStep: 0,
        isPlaying: false,
        speed: 1.0,
        autoRotate: true,
        showLabels: false,
        showGrid: true,
        wireframe: false
    });

    useEffect(() => {
        if (!containerRef.current) return;

        // Scene setup
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xF5F5F5);

        // Camera
        const camera = new THREE.PerspectiveCamera(
            50,
            containerRef.current.clientWidth / containerRef.current.clientHeight,
            0.1,
            2000
        );
        camera.position.set(22, 14, 22);

        // Renderer
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
        containerRef.current.appendChild(renderer.domElement);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xF0F0F0, 0.5);
        scene.add(ambientLight);

        const keyLight = new THREE.DirectionalLight(0xFFFFFF, 1.2);
        keyLight.position.set(30, 30, 30);
        keyLight.castShadow = true;
        scene.add(keyLight);

        // Grid
        if (animationState.showGrid) {
            const gridHelper = new THREE.GridHelper(50, 50, 0xD0D0D0, 0xE8E8E8);
            gridHelper.material.opacity = 0.25;
            gridHelper.material.transparent = true;
            gridHelper.position.y = -10;
            scene.add(gridHelper);
        }

        // Placeholder motor geometry
        const motorGroup = new THREE.Group();
        
        // Stator - Grey
        const stator = new THREE.Mesh(
            new THREE.CylinderGeometry(5.2, 5.2, 8.5, 64),
            new THREE.MeshStandardMaterial({ 
                color: 0xA9A9A9,
                metalness: 0.7,
                roughness: 0.4
            })
        );
        stator.castShadow = true;
        motorGroup.add(stator);

        // Rotor - Silver
        const rotor = new THREE.Mesh(
            new THREE.CylinderGeometry(3.7, 3.7, 8, 64),
            new THREE.MeshStandardMaterial({ 
                color: 0xC0C0C0,
                metalness: 0.9,
                roughness: 0.2
            })
        );
        rotor.castShadow = true;
        motorGroup.add(rotor);

        // Magnets - Orange (3 layers)
        for (let layer = 0; layer < 3; layer++) {
            const radius = 1.5 + (layer * 0.7);
            for (let i = 0; i < 12; i++) {
                const magnet = new THREE.Mesh(
                    new THREE.BoxGeometry(0.4, 2 + (layer * 0.5), 0.2),
                    new THREE.MeshStandardMaterial({ 
                        color: 0xFF8C00,
                        metalness: 0.0,
                        roughness: 0.8
                    })
                );
                const angle = (i / 12) * Math.PI * 2;
                magnet.position.x = Math.cos(angle) * radius;
                magnet.position.z = Math.sin(angle) * radius;
                magnet.position.y = -2.5 + (layer * 1.5);
                magnet.rotation.y = angle;
                magnet.castShadow = true;
                motorGroup.add(magnet);
            }
        }

        scene.add(motorGroup);

        // Animation loop
        let animationId;
        const animate = () => {
            animationId = requestAnimationFrame(animate);
            
            if (animationState.autoRotate) {
                motorGroup.rotation.y += 0.005;
            }
            
            renderer.render(scene, camera);
        };
        animate();

        // Handle resize
        const handleResize = () => {
            if (!containerRef.current) return;
            camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
        };
        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationId);
            if (containerRef.current) {
                containerRef.current.removeChild(renderer.domElement);
            }
            renderer.dispose();
        };
    }, [animationState]);

    return (
        <div className="w-full h-full bg-slate-50 rounded-xl overflow-hidden border border-slate-200">
            {/* Canvas Container */}
            <div 
                ref={containerRef} 
                className="w-full h-[600px] relative"
            />
            
            {/* Controls Panel */}
            <div className="p-6 bg-white border-t border-slate-200">
                <div className="flex flex-wrap gap-4 items-center justify-between">
                    <div className="flex gap-2">
                        <button 
                            onClick={() => setAnimationState(prev => ({ ...prev, autoRotate: !prev.autoRotate }))}
                            className={`px-4 py-2 rounded-lg font-medium transition-all ${
                                animationState.autoRotate 
                                    ? 'bg-[#0099CC] text-white' 
                                    : 'bg-slate-100 text-slate-700'
                            }`}
                        >
                            {animationState.autoRotate ? 'Rotating' : 'Paused'}
                        </button>
                        <button 
                            onClick={() => setAnimationState(prev => ({ ...prev, showGrid: !prev.showGrid }))}
                            className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg font-medium hover:bg-slate-200 transition-all"
                        >
                            {animationState.showGrid ? 'Hide Grid' : 'Show Grid'}
                        </button>
                    </div>
                    
                    <div className="text-sm text-slate-600">
                        <span className="font-semibold">Color Key:</span>
                        <span className="ml-3">🔘 Grey = Stator</span>
                        <span className="ml-3">⚪ Silver = Rotor</span>
                        <span className="ml-3">🟠 Orange = Ferrite Magnets</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Motor3D;
