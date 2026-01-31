'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BarChart3, MessageSquare, Heart, Share2, Trophy, Users, TrendingUp, Calendar } from 'lucide-react';

interface CommunityMember {
  id: string;
  name: string;
  avatar: string;
  role: string;
  skill: string;
  level: number;
  achievement: string;
  progress: number;
  story: string;
  likes: number;
  comments: number;
  isOnline: boolean;
}

interface CommunityEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  participants: number;
  type: 'workshop' | 'tournament' | 'challenge' | 'meetup';
  status: 'upcoming' | 'live' | 'completed';
}

export default function CommunityShowcase() {
  const communityMembers: CommunityMember[] = [
    {
      id: '1',
      name: 'Alex Chen',
      avatar: '/avatars/alex-chen.jpg',
      role: 'Comunicación Avanzada',
      skill: 'Oratoria',
      level: 42,
      achievement: 'Ganador del Torneo de Debate 2024',
      progress: 85,
      story: 'Pasé de tener miedo escénico a ganar competencias nacionales de debate en solo 6 meses.',
      likes: 245,
      comments: 32,
      isOnline: true,
    },
    {
      id: '2',
      name: 'Sofia Rodríguez',
      avatar: '/avatars/sofia-rodriguez.jpg',
      role: 'Liderazgo',
      skill: 'Gestión de Equipos',
      level: 38,
      achievement: 'Líder del Proyecto Comunitario "Tech for Good"',
      progress: 72,
      story: 'Aprendí a motivar equipos distribuidos y logramos impactar a 500+ personas con nuestro proyecto.',
      likes: 189,
      comments: 28,
      isOnline: false,
    },
    {
      id: '3',
      name: 'Marcus Johnson',
      avatar: '/avatars/marcus-johnson.jpg',
      role: 'Desarrollo Técnico',
      skill: 'React Avanzado',
      level: 45,
      achievement: 'Creador del juego "Code Quest"',
      progress: 91,
      story: 'Transformé mi conocimiento técnico en un juego educativo que ayuda a otros a aprender programación.',
      likes: 312,
      comments: 45,
      isOnline: true,
    },
    {
      id: '4',
      name: 'Priya Sharma',
      avatar: '/avatars/priya-sharma.jpg',
      role: 'Creatividad',
      skill: 'Diseño Narrativo',
      level: 35,
      achievement: 'Autora de "StoryCraft: El Juego"',
      progress: 68,
      story: 'Combiné mi pasión por la escritura con el diseño de juegos para crear experiencias educativas únicas.',
      likes: 156,
      comments: 19,
      isOnline: true,
    },
  ];

  const communityStats = [
    {
      label: 'Miembros Activos',
      value: '12.4K',
      description: '+320 esta semana',
      color: 'bg-indigo-500/20 text-indigo-300',
      icon: <Users className="w-5 h-5" />,
    },
    {
      label: 'Eventos Mensuales',
      value: '48',
      description: '6 en vivo ahora',
      color: 'bg-blue-500/20 text-blue-300',
      icon: <Calendar className="w-5 h-5" />,
    },
    {
      label: 'Logros Compartidos',
      value: '3.2K',
      description: '+15% vs. mes pasado',
      color: 'bg-amber-500/20 text-amber-300',
      icon: <Trophy className="w-5 h-5" />,
    },
    {
      label: 'Interacciones',
      value: '28.7K',
      description: 'likes y comentarios',
      color: 'bg-emerald-500/20 text-emerald-300',
      icon: <Heart className="w-5 h-5" />,
    },
  ];

  const communityEvents: CommunityEvent[] = [
    {
      id: '1',
      title: 'Torneo de Debate Express',
      description: 'Competencia rápida de argumentación con temas sorpresa',
      date: 'Hoy, 19:00 UTC',
      participants: 128,
      type: 'tournament',
      status: 'upcoming',
    },
    {
      id: '2',
      title: 'Workshop: Storytelling para Juegos',
      description: 'Aprende a crear narrativas envolventes para experiencias interactivas',
      date: 'Mañana, 15:00 UTC',
      participants: 89,
      type: 'workshop',
      status: 'upcoming',
    },
    {
      id: '3',
      title: 'Reto de Programación en 48h',
      description: 'Desarrolla un minijuego educativo en tiempo récord',
      date: 'En curso',
      participants: 56,
      type: 'challenge',
      status: 'live',
    },
    {
      id: '4',
      title: 'Meetup Global de SkillCraft',
      description: 'Conecta con miembros de la comunidad mundial',
      date: '15 Dic, 20:00 UTC',
      participants: 210,
      type: 'meetup',
      status: 'upcoming',
    },
  ];

  const getEventTypeColor = (type: CommunityEvent['type']) => {
    switch (type) {
      case 'workshop': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'tournament': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'challenge': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'meetup': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusColor = (status: CommunityEvent['status']) => {
    switch (status) {
      case 'live': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'upcoming': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'completed': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/20 border border-indigo-500/30">
          <Users className="w-4 h-4 text-indigo-400" />
          <span className="text-sm font-medium text-indigo-300">Comunidad Activa</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-indigo-200 bg-clip-text text-transparent">
          Únete a Nuestra Comunidad
        </h2>
        <p className="text-xl text-slate-300 max-w-3xl mx-auto">
          Conecta con miles de aprendices, comparte tus logros y participa en eventos exclusivos
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Historias de Éxito */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <Trophy className="w-6 h-6 text-amber-500" />
              Historias de Éxito
            </h3>
            <Badge variant="outline" className="border-emerald-500/30 text-emerald-400">
              <TrendingUp className="w-3 h-3 mr-1" />
              +15% esta semana
            </Badge>
          </div>

          <div className="space-y-4">
            {communityMembers.map((member) => (
              <Card key={member.id} className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:bg-slate-800/70 transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="relative">
                      <Avatar className="h-14 w-14 border-2 border-slate-600">
                        <AvatarImage src={member.avatar} alt={member.name} />
                        <AvatarFallback className="bg-slate-700">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      {member.isOnline && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-800" />
                      )}
                    </div>

                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-bold text-white">{member.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="secondary" className="bg-slate-700/50 text-slate-300">
                              {member.role}
                            </Badge>
                            <span className="text-sm text-slate-400">Nivel {member.level}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-white">{member.progress}%</div>
                          <div className="text-xs text-slate-400">Progreso</div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="text-sm font-medium text-amber-400">{member.achievement}</div>
                        </div>
                        <p className="text-slate-300 text-sm leading-relaxed">{member.story}</p>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-4">
                          <button className="flex items-center gap-1 text-slate-400 hover:text-red-400 transition-colors">
                            <Heart className="w-4 h-4" />
                            <span className="text-sm">{member.likes}</span>
                          </button>
                          <button className="flex items-center gap-1 text-slate-400 hover:text-blue-400 transition-colors">
                            <MessageSquare className="w-4 h-4" />
                            <span className="text-sm">{member.comments}</span>
                          </button>
                          <button className="flex items-center gap-1 text-slate-400 hover:text-emerald-400 transition-colors">
                            <Share2 className="w-4 h-4" />
                          </button>
                        </div>
                        <Button variant="outline" size="sm" className="border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/20">
                          Seguir
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Eventos y Actividades */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <Users className="w-6 h-6 text-blue-500" />
              Eventos en Vivo
            </h3>
            <Button variant="outline" className="border-blue-500/30 text-blue-400 hover:bg-blue-500/20">
              Ver Todos
            </Button>
          </div>

          <div className="space-y-4">
            {communityEvents.map((event) => (
              <Card key={event.id} className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:bg-slate-800/70 transition-all">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge className={getEventTypeColor(event.type)}>
                            {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                          </Badge>
                          <Badge variant="outline" className={getStatusColor(event.status)}>
                            {event.status === 'live' ? '🔴 EN VIVO' : event.status}
                          </Badge>
                        </div>
                        <h4 className="font-bold text-white text-lg">{event.title}</h4>
                        <p className="text-slate-300 text-sm">{event.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
                            <Users className="w-4 h-4 text-slate-300" />
                          </div>
                          <div>
                            <div className="text-sm text-slate-400">Participantes</div>
                            <div className="font-medium text-white">{event.participants}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
                            <svg className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <div>
                            <div className="text-sm text-slate-400">Fecha</div>
                            <div className="font-medium text-white">{event.date}</div>
                          </div>
                        </div>
                      </div>

                      <Button 
                        className={event.status === 'live' 
                          ? 'bg-red-500 hover:bg-red-600' 
                          : 'bg-blue-500 hover:bg-blue-600'
                        }
                      >
                        {event.status === 'live' ? 'Unirse Ahora' : 'Reservar Lugar'}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Estadísticas de la Comunidad */}
          <Card className="bg-gradient-to-br from

slate-800/50 to-indigo-900/30 border-slate-700/50 backdrop-blur-sm">
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-green-500" />
                Estadísticas de la Comunidad
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {communityStats.map((stat) => (
                  <div key={stat.label} className="space-y-2 p-4 rounded-lg bg-slate-800/50">
                    <div className="flex items-center gap-2">
                      <div className={`p-2 rounded-lg ${stat.color}`}>
                        {stat.icon}
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-white">{stat.value}</div>
                        <div className="text-sm text-slate-300">{stat.label}</div>
                      </div>
                    </div>
                    <div className="text-xs text-slate-400">{stat.description}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* CTA para unirse a la comunidad */}
      <div className="mt-12 text-center">
        <Card className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 border-blue-500/30 backdrop-blur-sm">
          <CardContent className="p-8">
            <div className="space-y-4">
              <h3 className="text-3xl font-bold text-white">
                ¿Listo para unirte a nuestra comunidad?
              </h3>
              <p className="text-slate-300 text-lg max-w-2xl mx-auto">
                Conecta con miles de estudiantes, participa en eventos exclusivos y acelera tu aprendizaje junto a otros.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" className="bg-blue-500 hover:bg-blue-600 text-white px-8">
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Unirse al Discord
                </Button>
                <Button size="lg" variant="outline" className="border-blue-500/50 text-blue-400 hover:bg-blue-500/20 px-8">
                  <Calendar className="w-5 h-5 mr-2" />
                  Ver Eventos Próximos
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
