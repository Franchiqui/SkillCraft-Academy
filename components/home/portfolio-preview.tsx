'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ArrowRight, Trophy, Star, TrendingUp, Users, Target } from 'lucide-react';
import Link from 'next/link';

interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  skill: string;
  level: number;
  progress: number;
  completed: boolean;
  badges: number;
  lastUpdated: string;
  gameType: string;
}

interface PortfolioStats {
  totalSkills: number;
  completedProjects: number;
  averageLevel: number;
  totalBadges: number;
  streakDays: number;
  rank: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: '1',
    title: 'Negociación Estratégica',
    description: 'Simulación de negociación empresarial con múltiples partes interesadas',
    skill: 'Comunicación',
    level: 4,
    progress: 85,
    completed: false,
    badges: 3,
    lastUpdated: '2024-01-15',
    gameType: 'Simulador'
  },
  {
    id: '2',
    title: 'Gestión de Equipos Ágiles',
    description: 'Liderazgo de equipos en entornos de desarrollo rápido',
    skill: 'Liderazgo',
    level: 3,
    progress: 100,
    completed: true,
    badges: 5,
    lastUpdated: '2024-01-10',
    gameType: 'Estrategia'
  },
  {
    id: '3',
    title: 'Resolución de Conflictos',
    description: 'Manejo de situaciones complejas en equipo',
    skill: 'Liderazgo',
    level: 2,
    progress: 60,
    completed: false,
    badges: 2,
    lastUpdated: '2024-01-14',
    gameType: 'Minijuego'
  },
  {
    id: '4',
    title: 'Presentaciones Impactantes',
    description: 'Técnicas avanzadas de comunicación y oratoria',
    skill: 'Comunicación',
    level: 3,
    progress: 100,
    completed: true,
    badges: 4,
    lastUpdated: '2024-01-05',
    gameType: 'Simulador'
  }
];

const portfolioStats: PortfolioStats = {
  totalSkills: 8,
  completedProjects: 12,
  averageLevel: 3.2,
  totalBadges: 24,
  streakDays: 14,
  rank: 'Oro'
};

const skillColors: Record<string, string> = {
  'Comunicación': 'bg-blue-500',
  'Liderazgo': 'bg-purple-500',
  'Tecnología': 'bg-green-500',
  'Creatividad': 'bg-pink-500',
  'Analítica': 'bg-orange-500'
};

const levelLabels: Record<number, string> = {
  1: 'Principiante',
  2: 'Intermedio',
  3: 'Avanzado',
  4: 'Experto',
  5: 'Maestro'
};

export default function PortfolioPreview() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Tu Portafolio de Habilidades
        </h2>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
          Visualiza y comparte tu progreso. Cada juego completado fortalece tu portafolio profesional.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {portfolioItems.map((item) => (
              <Card key={item.id} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-white text-lg">{item.title}</CardTitle>
                      <CardDescription className="text-slate-400">{item.gameType}</CardDescription>
                    </div>
                    <Badge 
                      className={`${skillColors[item.skill] || 'bg-gray-500'} text-white`}
                    >
                      {item.skill}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-300 text-sm">{item.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Nivel {item.level}</span>
                      <span className="text-slate-300">{levelLabels[item.level]}</span>
                    </div>
                    <Progress value={item.progress} className="h-2" />
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Trophy className="h-4 w-4 text-yellow-500" />
                        <span className="text-sm text-slate-300">{item.badges} badges</span>
                      </div>
                      {item.completed && (
                        <Badge variant="outline" className="border-green-500 text-green-500">
                          Completado
                        </Badge>
                      )}
                    </div>
                    <Button size="sm" variant="ghost" className="text-blue-400 hover:text-blue-300">
                      Continuar
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Estadísticas</CardTitle>
              <CardDescription>Tu progreso general</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Target className="h-4 w-4 text-blue-500" />
                    <span className="text-sm text-slate-400">Habilidades</span>
                  </div>
                  <p className="text-2xl font-bold text-white">{portfolioStats.totalSkills}</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Trophy className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm text-slate-400">Proyectos</span>
                  </div>
                  <p className="text-2xl font-bold text-white">{portfolioStats.completedProjects}</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-slate-400">Nivel Promedio</span>
                  </div>
                  <p className="text-2xl font-bold text-white">{portfolioStats.averageLevel.toFixed(1)}</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-purple-500" />
                    <span className="text-sm text-slate-400">Badges</span>
                  </div>
                  <p className="text-2xl font-bold text-white">{portfolioStats.totalBadges}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Racha Actual</span>
                  <span className="text-lg font-semibold text-white">{portfolioStats.streakDays} días</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Rango</span>
                  <Badge className="bg-gradient-to-r from-yellow-600 to-yellow-400 text-white">
                    {portfolioStats.rank}
                  </Badge>
                </div>
              </div>

              <div className="pt-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Users className="h-4 w-4 text-slate-400" />
                  <span className="text-sm text-slate-400">Comparativa con la comunidad</span>
                </div>
                <Progress value={75} className="h-2" />
                <p className="text-xs text-slate-400 mt-2">Estás en el top 25% de los jugadores</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 border-blue-700/50 backdrop-blur-sm">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">Comparte tu Progreso</h3>
                <p className="text-slate-300 text-sm">
                  Exporta tu portafolio como PDF o compártelo en LinkedIn para mostrar tus habilidades.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button className="bg-white text-slate-900 hover:bg-slate-200">
                    Exportar PDF
                  </Button>
                  <Button variant="outline" className="border-blue-500 text-blue-500 hover:bg-blue-500/10">
                    Compartir
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="text-center pt-4">
        <Link href="/portfolio">
          <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            Ver Portafolio Completo
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
