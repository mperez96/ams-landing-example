'use client';
import { useEffect, useRef } from 'react';

const FinisherAnimation = ({ children, className = '', style = {} }) => {
    const headerRef = useRef(null);
    const finisherInstanceRef = useRef(null);

    useEffect(() => {
        const loadFinisherScript = () => {
            return new Promise((resolve, reject) => {
                if (window.FinisherHeader) {
                    resolve();
                    return;
                }

                const script = document.createElement('script');
                script.src = '/finisher-header.es5.min.js';
                script.type = 'text/javascript';
                script.onload = resolve;
                script.onerror = reject;
                document.body.appendChild(script);
            });
        };

        const initializeHeader = () => {
            setTimeout(() => {
                if (headerRef.current && window.FinisherHeader) {
                    if (finisherInstanceRef.current) {
                        try {
                            finisherInstanceRef.current.destroy?.();
                        } catch (e) {
                            console.warn('Error destroying previous Finisher instance:', e);
                        }
                    }

                    try {
                        finisherInstanceRef.current = new window.FinisherHeader({
                            "target": headerRef.current,
                            "count": 6,
                            "size": {
                                "min": 1100,
                                "max": 1300,
                                "pulse": 0
                            },
                            "speed": {
                                "x": {
                                    "min": 0.1,
                                    "max": 0.3
                                },
                                "y": {
                                    "min": 0.1,
                                    "max": 0.3
                                }
                            },
                            "colors": {
                                "background": "#6477ff",
                                "particles": [
                                    "#000fff",
                                    "#ff444f",
                                    "#000fff",
                                ]
                            },
                            "blending": "overlay",
                            "opacity": {
                                "center": 1,
                                "edge": 0.1
                            },
                            "skew": -2,
                            "shapes": [
                                "c"
                            ]
                        });
                    } catch (error) {
                        console.error('Error initializing FinisherHeader:', error);
                    }
                }
            }, 100);
        };

        loadFinisherScript()
            .then(initializeHeader)
            .catch(error => {
                console.error('Failed to load Finisher Header script:', error);
            });

        return () => {
            if (finisherInstanceRef.current) {
                try {
                    finisherInstanceRef.current.destroy?.();
                } catch (e) {
                    console.warn('Error during cleanup:', e);
                }
            }
        };
    }, []);

    const defaultStyle = {
        width: '100%',
        minHeight: '100vh',
        position: 'relative',
        ...style
    };

    return (
        <div
            ref={headerRef}
            className={`finisher-header ${className}`}
            style={defaultStyle}
        >
            {children}
        </div>
    );
};

export default FinisherAnimation;