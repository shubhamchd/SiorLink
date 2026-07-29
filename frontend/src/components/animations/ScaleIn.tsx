"use client";

import { motion } from "framer-motion";

interface ScaleInProps {
    children: React.ReactNode;
}

export default function ScaleIn({
    children,
}: ScaleInProps) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                scale: 0.92,
            }}
            whileInView={{
                opacity: 1,
                scale: 1,
            }}
            viewport={{
                once: true,
            }}
            transition={{
                duration: 0.7,
            }}
        >
            {children}
        </motion.div>
    );
}
