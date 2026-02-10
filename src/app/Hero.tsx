'use client'

import { AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Boxes } from "@/components/ui/background-boxes";
import { Button } from "@/components/ui/button";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { FlipWords } from "@/components/ui/flip-words";
import { GlowingEffect } from "@/components/ui/glowing-effect";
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
        <div className="relative h-screen overflow-hidden  text-center flex flex-col justify-center items-center">
            <DottedGlowBackground
  className="pointer-events-none mask-radial-to-90% mask-radial-at-center opacity-25 dark:opacity-90"
  opacity={0.9}
  gap={12}                        // un poco más espaciado para que respire
  radius={1.4}                    // glow más concentrado y sutil
  colorLightVar="--color-neutral-600"     // gris medio en light
  glowColorLightVar="--color-blue-500/0.4" // toque azul muy suave en light
  colorDarkVar="--color-neutral-800"      // gris oscuro casi negro
  glowColorDarkVar="--color-sky-700"      // azul cielo apagado, elegante en dark
  backgroundOpacity={0.05}                // fondo gris-azulado muy leve
  speedMin={0.25}
  speedMax={1.2}
  speedScale={0.9}                        // movimiento lento y calmado
/>
            <div className="relative z-20 flex flex-col items-center gap-5 md:flex-row">
                <div className="flex flex-col items-center md:items-end min-w-130 relative p-2">
                    <GlowingEffect
                        spread={40}
                        glow={true}
                        disabled={false}
                        proximity={64}
                        inactiveZone={0.01}
                    />
                    <TypewriterEffectSmooth words={[
                        { text: 'Raúl Contreras Morán', className: "text-2xl md:text-5xl " }
                    ]} />
                    <div className={clsx(opacityClass, 'min-w-70 md:text-3xl')}>Programador web en {nameVisible && <FlipWords className=" font-bold" words={[
                        'React', 'Javascript', 'PHP', 'Vue', "mas..."
                    ]} />} </div>
                    <Button size={'lg'} className={clsx('mt-5 cursor-pointer', opacityClass)} onClick={() => {
                        // alert('Holaaa')
                    }}>Contactar</Button>
                </div>
                <Avatar radius="full"
                    src={'/avatar.jpeg'} fallback="RCM"
                    size={{ initial: '8', md: '9' }}
                />
            </div>
        </div>
    )
}