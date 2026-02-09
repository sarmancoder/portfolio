'use client'

import { AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Boxes } from "@/components/ui/background-boxes";
import { Button } from "@/components/ui/button";
import { FlipWords } from "@/components/ui/flip-words";
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect";
import { Avatar } from "@radix-ui/themes";
import clsx from "clsx";
import { useEffect, useMemo, useState } from "react";

export default function Hero() {
    const [nameVisible, setNameVisible] = useState(false)
    const opacityClass = useMemo(() => clsx('transition-opacity', {
        'opacity-100': nameVisible,
        'opacity-0': !nameVisible,
    }), [nameVisible])
    useEffect(() => {
        new Promise((r) => setTimeout(r, 3000)).then(() => {
            setNameVisible(true)
        })
    }, [])
    return (
        <div className="relative h-96 overflow-hidden text-white text-center bg-slate-900 flex flex-col justify-center items-center">
            <Boxes />
            <div className="relative z-20 flex flex-col items-center gap-5 md:flex-row">
                <div className="flex flex-col items-center md:items-end">
                    <TypewriterEffectSmooth words={[
                        { text: 'Raúl Contreras Morán', className: "text-3xl text-white" }
                    ]} />
                    <div className={opacityClass}>Programador web en {nameVisible && <FlipWords className="text-white font-bold" words={[
                        'React', 'Javascript', 'PHP', 'Vue', "mas..."
                    ]} />} </div>
                    <Button className={clsx('mt-5', opacityClass)}>Contactar</Button>
                </div>
                <Avatar fallback="RCM" size={{ initial: '6', sm: '8' }}>
                    <AvatarImage src={'/avatar.jpeg'} alt="Mi avatar" />
                    <AvatarFallback>RCM</AvatarFallback>
                </Avatar>
            </div>
        </div>
    )
}