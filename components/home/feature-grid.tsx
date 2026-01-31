'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Users, Trophy, Brain, Zap, Shield, Target, BarChart } from "lucide-react";

interface FeatureItem {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  badge: string;
  color: string;
}

const features: FeatureItem[] = [
  {
    id: 1,
    title: "Aprendizaje Gamificado",
    description: "Transforma el desarrollo de habilidades en una experiencia de juego con misiones, logros y recompensas.",
    icon: <Trophy className="h-6 w-6" />,
    badge: "Popular",
    color: "from-yellow-500 to-orange-500"
  },
  {
    id: 2,
    title: "Mentoría con IA",
    description: "Asistente inteligente que adapta los ejercicios a tu nivel y proporciona feedback en tiempo real.",
    icon: <Brain className="h-6 w-6" />,
    badge: "Nuevo",
    color: "from-purple-500 to-pink-500"
  },
  {
    id: 3,
    title: "Simuladores Interactivos",
    description: "Practica situaciones reales en entornos seguros con retroalimentación inmediata.",
    icon: <Target className="h-6 w-6" />,
    badge: "Práctico",
    color: "from-green-500 to-emerald-500"
  },
  {
    id: 4,
    title: "Comunidad Activa",
    description: "Conecta con otros estudiantes, participa en desafíos grupales y comparte tus progresos.",
    icon: <Users className="h-6 w-6" />,
    badge: "Social",
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 5,
    title: "Progreso Medible",
    description: "Dashboard detallado con métricas, estadísticas y certificados de habilidades adquiridas.",
    icon: <BarChart className="h-6 w-6" />,
    badge: "Analítico",
    color: "from-indigo-500 to-blue-500"
  },
  {
    id: 6,
    title: "Rutas Personalizadas",
    description: "Plan de aprendizaje adaptado a tus objetivos profesionales y nivel actual.",
    icon: <Sparkles className="h-6 w-6" />,
    badge: "Personalizado",
    color: "from-rose-500 to-red-500"
  },
  {
    id: 7,
    title: "Retos Diarios",
    description: "Micro-lecciones y desafíos cortos para mantener la consistencia en tu aprendizaje.",
    icon: <Zap className="h-6 w-6" />,
    badge: "Rápido",
    color: "from-amber-500 to-yellow-500"
  },
  {
    id: 8,
    title: "Portfolio Digital",
    description: "Muestra tus habilidades con proyectos reales y certificados verificables.",
    icon: <Shield className="h-6 w-6" />,
    badge: "Profesional",
    color: "from-slate-600 to-gray-500"
  }
];

export default function FeatureGrid() {
  return (
    <div className="py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Características <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Destacadas</span>
        </h2>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
          Todo lo que necesitas para transformar tu desarrollo profesional en una experiencia memorable
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature) => (
          <Card 
            key={feature.id} 
            className="group relative overflow-hidden border-slate-700 bg-slate-800/50 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/10"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
            
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-lg bg-gradient-to-br ${feature.color}`}>
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </div>
                <Badge 
                  variant="secondary" 
                  className="bg-slate-700/50 text-slate-300 border-slate-600"
                >
                  {feature.badge}
                </Badge>
              </div>
              <CardTitle className="text-lg text-white group-hover:text-cyan-100 transition-colors">
                {feature.title}
              </CardTitle>
            </CardHeader>
            
            <CardContent>
              <CardDescription className="text-slate-400 group-hover:text-slate-300 transition-colors">
                {feature.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12 text-center">
        <div className="inline-flex items-center justify-center p-1 bg-gradient-to-r from-slate-800 to-slate-900 rounded-full">
          <div className="flex items-center gap-2 px-6 py-2 bg-slate-900/80 rounded-full">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            <span className="text-sm text-slate-300">
              Más de <span className="font-semibold text-white">10,000</span> estudiantes activos
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
