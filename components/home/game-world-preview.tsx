'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Globe, Users, Trophy, Sparkles, ArrowRight, Lock, CheckCircle } from 'lucide-react';
import Link from 'next/link';

interface WorldCard {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  gradient: string;
  features: string[];
  unlocked: boolean;
  progress: number;
  totalQuests: number;
  playerCount: number;
}

const gameWorlds: WorldCard[] = [
  {
    id: 'communication-realm',
    title: 'Reino de la Comunicación',
    description: 'Domina el arte de la comunicación efectiva a través de diálogos interactivos y desafíos de oratoria.',
    icon: <Users className="h-6 w-6" />,
    color: 'text-blue-400',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    features: ['Diálogos con NPCs', 'Simulaciones de presentaciones', 'Desafíos de negociación'],
    unlocked: true,
    progress: 65,
    totalQuests: 12,
    playerCount: 1245
  },
  {
    id: 'tech-nexus',
    title: 'Nexo Tecnológico',
    description: 'Explora mundos de código y algoritmos mientras resuelves puzzles de programación y arquitectura.',
    icon: <Globe className="h-6 w-6" />,
    color: 'text-emerald-400',
    gradient: 'from-emerald-500/20 to-green-500/20',
    features: ['Puzzles de algoritmos', 'Desafíos de debugging', 'Simulaciones de sistemas'],
    unlocked: true,
    progress: 40,
    totalQuests: 18,
    playerCount: 892
  },
  {
    id: 'leadership-citadel',
    title: 'Ciudadela del Liderazgo',
    description: 'Construye y lidera equipos virtuales mientras enfrentas desafíos de gestión y toma de decisiones.',
    icon: <Trophy className="h-6 w-6" />,
    color: 'text-amber-400',
    gradient: 'from-amber-500/20 to-orange-500/20',
    features: ['Simulaciones de equipo', 'Crisis management', 'Planificación estratégica'],
    unlocked: false,
    progress: 0,
    totalQuests: 15,
    playerCount: 567
  },
  {
    id: 'creative-dimension',
    title: 'Dimensión Creativa',
    description: 'Desata tu creatividad con desafíos de diseño, narrativa y resolución de problemas innovadores.',
    icon: <Sparkles className="h-6 w-6" />,
    color: 'text-purple-400',
    gradient: 'from-purple-500/20 to-pink-500/20',
    features: ['Desafíos de diseño', 'Creación de narrativas', 'Brainstorming colaborativo'],
    unlocked: true,
    progress: 25,
    totalQuests: 10,
    playerCount: 734
  }
];

export default function GameWorldPreview() {
  return (
    <div className="py-12 md:py-20">
      <div className="text-center mb-12">
        <Badge variant="outline" className="mb-4 px-4 py-1 border-indigo-500 text-indigo-300">
          <Sparkles className="h-3 w-3 mr-2" />
          Mundos Interactivos
        </Badge>
        <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Explora Mundos de Habilidades
        </h2>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
          Sumérgete en universos temáticos donde cada misión te acerca a dominar habilidades reales.
          Aprende jugando en entornos inmersivos diseñados por expertos.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {gameWorlds.map((world) => (
          <Card 
            key={world.id} 
            className={`bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all duration-300 hover:scale-[1.02] ${!world.unlocked ? 'opacity-75' : ''}`}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${world.gradient}`}>
                  <div className={world.color}>
                    {world.icon}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={world.unlocked ? "default" : "secondary"} className="text-xs">
                    {world.unlocked ? (
                      <>
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Desbloqueado
                      </>
                    ) : (
                      <>
                        <Lock className="h-3 w-3 mr-1" />
                        Próximamente
                      </>
                    )}
                  </Badge>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-2 text-white">{world.title}</h3>
              <p className="text-slate-300 text-sm mb-4">{world.description}</p>

              <div className="space-y-3 mb-6">
                {world.features.map((feature, index) => (
                  <div key={index} className="flex items-center text-sm text-slate-400">
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-500 mr-2" />
                    {feature}
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                {world.unlocked && (
                  <>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Progreso</span>
                        <span className="text-blue-300">{world.progress}%</span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-500"
                          style={{ width: `${world.progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex justify-between text-sm text-slate-400">
                      <div className="flex items-center">
                        <Users className="h-3 w-3 mr-1" />
                        {world.playerCount.toLocaleString()} jugadores
                      </div>
                      <div>
                        {Math.floor(world.progress * world.totalQuests / 100)}/{world.totalQuests} misiones
                      </div>
                    </div>
                  </>
                )}

                <Button 
                  className={`w-full ${world.unlocked ? 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600' : 'bg-slate-700 hover:bg-slate-600'}`}
                  disabled={!world.unlocked}
                  asChild
                >
                  <Link href={world.unlocked ? `/worlds/${world.id}` : '#'}>
                    {world.unlocked ? 'Explorar Mundo' : 'Próximamente'}
                    {world.unlocked && <ArrowRight className="ml-2 h-4 w-4" />}
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Button 
          variant="outline" 
          size="lg"
          className="border-indigo-500 text-indigo-300 hover:bg-indigo-500/10 hover:text-indigo-200"
          asChild
        >
          <Link href="/worlds">
            Ver Todos los Mundos
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
