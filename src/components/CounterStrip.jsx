
import React, { useEffect, useRef, useState } from "react";

const counterData = [
   
    {
        value: 20000,
        suffix: "+",
        label: "Happy & Satisfied Clients",
    },
    {
        value: 15,
        suffix: "+",
        label: "Hydraulic Product Categories",
    },
    {
        value: new Date().getFullYear() - 2014,
        suffix: "+",
        label: "Years of Industry Experience",
    },
    {
        value: "Delhi",
        suffix: "",
        label: "Proudly Based In",
    },
];

const CounterStrip = () => {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);
    const [progress, setProgress] = useState(0);

    // Detect when the section enters the viewport
    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        if (!("IntersectionObserver" in window)) {
            setIsVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.01,
            }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    // Counter animation
    useEffect(() => {
        if (!isVisible) return;

        if (
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            setProgress(1);
            return;
        }

        let animationFrame;
        let startTime = null;

        const duration = 2000;

        const animate = (timestamp) => {
            if (startTime === null) {
                startTime = timestamp;
            }

            const elapsed = timestamp - startTime;

            const currentProgress = Math.min(
                elapsed / duration,
                1
            );

            const easedProgress =
                1 - Math.pow(1 - currentProgress, 3);

            setProgress(easedProgress);

            if (currentProgress < 1) {
                animationFrame = requestAnimationFrame(animate);
            } else {
                setProgress(1);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrame);
    }, [isVisible]);

    return (
        <section
            className="counter-strip"
            ref={sectionRef}
            aria-label="Company at a glance"
        >
            <div className="container">
                <div className="counter-grid">
                    {counterData.map((item) => (
                        <div
                            className="counter-item"
                            key={item.label}
                        >
                            <div
                                className="counter-number"
                                aria-label={`${item.value ?? "Not available"}${item.suffix}`}
                            >
                                <span aria-hidden="true">
                                    {typeof item.value === "number"
                                        ? Math.floor(item.value * progress)
                                        : item.value ?? "—"}

                                    <sup>{item.suffix}</sup>
                                </span>
                            </div>

                            <p className="counter-label">
                                {item.label}
                            </p>

                            <span
                                className="counter-line"
                                aria-hidden="true"
                            ></span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CounterStrip;
