'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import {
  Sparkles,
  MessageSquare,
  Brain,
  Zap,
  ChevronRight,
  Star,
  Users,
  Target,
  TrendingUp,
  Clock,
  Play,
  Loader2,
  Send,
  Lightbulb,
  RefreshCw,
  Video,
  Check
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface MentorMessage {
  id: string;
  content: string;
  sender: 'mentor' | 'user';
  timestamp: Date;
  type: 'text' | 'feedback' | 'challenge';
}

interface SimulationOption {
  id: number;
  text: string;
}

interface SimulationFeedback {
  selectedOption: number;
  feedback: string;
  score: number;
  areas: string[];
  improvement: number;
}

interface MentorPersona {
  id: string;
  name: string;
  role: string;
  expertise: string[];
  avatar: string;
  color: string;
  description: string;
  initialMessage: string;
}

const mentorPersonas: MentorPersona[] = [
  {
    id: '1',
    name: 'Dr. Elena',
    role: 'Comunicación & Liderazgo',
    expertise: ['Oratoria', 'Negociación', 'Gestión de Equipos'],
    avatar: '/avatars/mentor-1.png',
    color: 'from-purple-500 to-pink-500',
    description: 'Ex-ejecutiva de Fortune 500 con 15 años de experiencia',
    initialMessage: '¡Hola! Veo que estás trabajando en tu presentación. ¿Te gustaría practicar la apertura conmigo?'
  },
  {
    id: '2',
    name: 'CodeMaster',
    role: 'Desarrollo Tecnológico',
    expertise: ['React', 'TypeScript', 'Arquitectura Cloud'],
    avatar: '/avatars/mentor-2.png',
    color: 'from-blue-500 to-cyan-500',
    description: 'Senior Engineer en empresa de Silicon Valley',
    initialMessage: 'Detecté un patrón en tu código que podría optimizarse. ¿Analizamos juntos?'
  },
  {
    id: '3',
    name: 'CreativeFlow',
    role: 'Diseño & Creatividad',
    expertise: ['UI/UX', 'Storytelling', 'Innovación'],
    avatar: '/avatars/mentor-3.png',
    color: 'from-orange-500 to-yellow-500',
    description: 'Director Creativo premiado internacionalmente',
    initialMessage: 'Tu proyecto tiene potencial único. ¿Exploramos cómo destacarlo más?'
  }
];

const initialMessages: MentorMessage[] = [
  {
    id: '1',
    content: '¡Bienvenido! Soy tu mentor de IA personalizado. Analicé tu progreso y tengo insights valiosos para compartir.',
    sender: 'mentor',
    timestamp: new Date(Date.now() - 3600000),
    type: 'text'
  },
  {
    id: '2',
    content: 'Noté que completaste el minijuego de negociación con 85% de efectividad. ¡Excelente trabajo!',
    sender: 'mentor',
    timestamp: new Date(Date.now() - 1800000),
    type: 'feedback'
  },
  {
    id: '3',
    content: '¿Te gustaría practicar una simulación de entrevista laboral? Puedo adaptarla a tu industria objetivo.',
    sender: 'mentor',
    timestamp: new Date(Date.now() - 600000),
    type: 'challenge'
  }
];

export default function MentorAIPreview() {
  const [selectedMentor, setSelectedMentor] = useState<MentorPersona>(mentorPersonas[0]);
  const [messages, setMessages] = useState<MentorMessage[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'simulation'>('chat');
  const [simulationFeedback, setSimulationFeedback] = useState<SimulationFeedback | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newUserMessage: MentorMessage = {
      id: Date.now().toString(),
      content: inputValue,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, newUserMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simular respuesta del mentor
    setTimeout(() => {
      const mentorResponses = [
        "Interesante punto. Basándome en tus datos de aprendizaje, te sugiero...",
        "¡Excelente pregunta! Según tu estilo de aprendizaje, la mejor estrategia sería...",
        "Analizando tu progreso, noté un patrón. Te recomiendo enfocarte en...",
        "Tu enfoque es prometedor. Para optimizar resultados, considera..."
      ];

      const randomResponse = mentorResponses[Math.floor(Math.random() * mentorResponses.length)];

      const mentorMessage: MentorMessage = {
        id: (Date.now() + 1).toString(),
        content: randomResponse,
        sender: 'mentor',
        timestamp: new Date(),
        type: 'text'
      };

      setMessages(prev => [...prev, mentorMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickAction = (action: string) => {
    const quickMessage: MentorMessage = {
      id: Date.now().toString(),
      content: action,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, quickMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const mentorMessage: MentorMessage = {
        id: (Date.now() + 1).toString(),
        content: `Perfecto, preparemos un ejercicio de ${action.toLowerCase()}. Empecemos con un escenario realista...`,
        sender: 'mentor',
        timestamp: new Date(),
        type: 'challenge'
      };

      setMessages(prev => [...prev, mentorMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const insights = [
    { metric: 'Progreso Semanal', value: '+24%', change: 'positive', icon: <TrendingUp className="h-4 w-4" /> },
    { metric: 'Habilidades Dominadas', value: '8/12', change: 'neutral', icon: <Target className="h-4 w-4" /> },
    { metric: 'Tiempo Promedio', value: '45min', change: 'positive', icon: <Clock className="h-4 w-4" /> },
    { metric: 'Retención', value: '92%', change: 'excellent', icon: <Brain className="h-4 w-4" /> }
  ];

  const challenges = [
    { title: 'Negociación Avanzada', difficulty: 'Media', reward: '500 XP', time: '15 min' },
    { title: 'Presentación Ejecutiva', difficulty: 'Alta', reward: '750 XP', time: '25 min' },
    { title: 'Resolución de Conflictos', difficulty: 'Baja', reward: '300 XP', time: '10 min' }
  ];

  const quickSuggestions = [
    '¿Puedes darme feedback sobre mi última presentación?',
    'Guíame en una negociación difícil con un cliente.',
    'Ayúdame a estructurar una reunión efectiva.',
    'Dame consejos para mejorar mi liderazgo en equipo.'
  ];

  const simulationOptions: SimulationOption[] = [
    {
      id: 1,
      text: 'Escuchas a cada miembro, reconoces logros y facilitas un plan de rescate colaborativo.'
    },
    {
      id: 2,
      text: 'Asignas tareas urgentes sin consultar al equipo para recuperar el tiempo perdido.'
    },
    {
      id: 3,
      text: 'Programas una reunión de feedback y propones coaching individual para resolver conflictos.'
    },
    {
      id: 4,
      text: 'Reasignas responsabilidades y estableces métricas estrictas con seguimiento diario.'
    }
  ];

  const handleSimulationChoice = (optionId: number) => {
    const feedbackByOption: Record<number, SimulationFeedback> = {
      1: {
        selectedOption: optionId,
        feedback: 'Excelente. Combinas empatía con acción, fomentando confianza y responsabilidad compartida.',
        score: 9,
        areas: ['Comunicación', 'Liderazgo', 'Coaching'],
        improvement: 18
      },
      2: {
        selectedOption: optionId,
        feedback: 'Riesgoso. Aceleras el ritmo, pero podrías aumentar resistencia y disminuir motivación.',
        score: 5,
        areas: ['Gestión del tiempo', 'Empatía'],
        improvement: 8
      },
      3: {
        selectedOption: optionId,
        feedback: 'Sólido. Atacas la raíz de los conflictos y desarrollas al equipo, aunque tardas más en resultados.',
        score: 8,
        areas: ['Resolución de conflictos', 'Mentoría'],
        improvement: 14
      },
      4: {
        selectedOption: optionId,
        feedback: 'Mejoras la claridad, pero corres riesgo de microgestión y poca autonomía del equipo.',
        score: 6,
        areas: ['Ejecución', 'Autonomía'],
        improvement: 10
      }
    };

    setSimulationFeedback(feedbackByOption[optionId]);
  };

  const resetSimulation = () => setSimulationFeedback(null);

  const goals = [
    {
      id: 1,
      title: 'Practicar 2 simulaciones de negociación',
      description: 'Refuerza tus habilidades de persuasión y empatía',
      completed: false
    },
    {
      id: 2,
      title: 'Completar sesión de feedback 360°',
      description: 'Recibe retroalimentación de tu equipo y mentores',
      completed: true
    },
    {
      id: 3,
      title: 'Mejorar puntuación de liderazgo a 9/10',
      description: 'Enfócate en gestión de conflictos y motivación',
      completed: false
    }
  ];

  const handleStartSession = () => {
    setActiveTab('simulation');
    setSimulationFeedback(null);
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 mb-4">
          <Sparkles className="h-6 w-6 text-purple-400" />
          <Badge variant="outline" className="border-purple-500 text-purple-300">
            IA Personalizada
          </Badge>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
          Mentoría con IA Inteligente
        </h2>
        <p className="text-xl text-slate-300 max-w-3xl mx-auto">
          Asistentes de IA especializados que analizan tu progreso y ofrecen guía personalizada en tiempo real
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Panel izquierdo - Selección de mentores */}
        <Card className="lg:col-span-1 bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-400" />
              Tus Mentores de IA
            </CardTitle>
            <CardDescription>
              Selecciona un mentor especializado en tu área de interés
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mentorPersonas.map((mentor) => (
                <motion.div
                  key={mentor.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <button
                    onClick={() => setSelectedMentor(mentor)}
                    className={cn(
                      "w-full p-4 rounded-xl text-left transition-all duration-300",
                      "border-2 hover:border-opacity-100",
                      selectedMentor.id === mentor.id
                        ? `border-opacity-100 bg-gradient-to-r ${mentor.color}/20`
                        : "border-slate-700 border-opacity-50 hover:bg-slate-800/50"
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12 ring-2 ring-slate-600">
                        <AvatarImage src={mentor.avatar} alt={mentor.name} />
                        <AvatarFallback className={cn(
                          "bg-gradient-to-br",
                          mentor.color
                        )}>
                          {mentor.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-white">{mentor.name}</h3>
                          <Badge variant="secondary" className="text-xs">
                            {mentor.role}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-400 mt-1">{mentor.description}</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {mentor.expertise.slice(0, 2).map((skill) => (
                            <Badge key={skill} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {mentor.expertise.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{mentor.expertise.length - 2}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 p-4 rounded-lg bg-gradient-to-r from-slate-800 to-slate-900/50 border border-slate-700">
              <div className="flex items-center gap-3 mb-3">
                <Zap className="h-5 w-5 text-yellow-400" />
                <h4 className="font-semibold text-white">Insights en Vivo</h4>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {insights.map((insight) => (
                  <div key={insight.metric} className="p-3 rounded-lg bg-slate-900/50">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-400">{insight.metric}</span>
                      {insight.icon}
                    </div>
                    <div className={cn(
                      "text-lg font-bold",
                      insight.change === 'positive' && 'text-green-400',
                      insight.change === 'excellent' && 'text-purple-400',
                      insight.change === 'neutral' && 'text-white'
                    )}>
                      {insight.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Panel central - Chat con IA */}
        <Card className="lg:col-span-2 bg-slate-800/50 border-slate-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12 ring-2 ring-slate-600">
                  <AvatarImage src={selectedMentor.avatar} alt={selectedMentor.name} />
                  <AvatarFallback className={cn(
                    "bg-gradient-to-br",
                    selectedMentor.color
                  )}>
                    {selectedMentor.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {selectedMentor.name}
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <span className="text-blue-400">{selectedMentor.role}</span>
                    <span className="text-slate-500">•</span>
                    <span>En línea</span>
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                  </CardDescription>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={activeTab === 'chat' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setActiveTab('chat')}
                  className="gap

-2"
                >
                  <MessageSquare className="h-4 w-4" />
                  Chat
                </Button>
                <Button
                  variant={activeTab === 'simulation' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setActiveTab('simulation')}
                  className="gap-2"
                >
                  <Play className="h-4 w-4" />
                  Simulación
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {activeTab === 'chat' ? (
              <>
                {/* Historial del chat */}
                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        "flex gap-3",
                        message.sender === 'user' ? 'justify-end' : 'justify-start'
                      )}
                    >
                      {message.sender === 'mentor' && (
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={selectedMentor.avatar} alt={selectedMentor.name} />
                          <AvatarFallback className={cn(
                            "bg-gradient-to-br",
                            selectedMentor.color
                          )}>
                            {selectedMentor.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={cn(
                          "rounded-2xl px-4 py-3 max-w-[80%]",
                          message.sender === 'user'
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                            : 'bg-slate-700 text-slate-200'
                        )}
                      >
                        <p className="text-sm">{message.content}</p>
                        <p className="text-xs opacity-70 mt-1 text-right">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                      {message.sender === 'user' && (
                        <Avatar className="h-8 w-8">
                          <AvatarImage src="/avatars/user-default.png" alt="Tú" />
                          <AvatarFallback className="bg-gradient-to-br from-slate-600 to-slate-800">
                            T
                          </AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}
                </div>

                {/* Input del chat */}
                <div className="flex gap-2">
                  <Input
                    placeholder={`Pregunta a ${selectedMentor.name.split(' ')[0]} sobre ${selectedMentor.expertise[0].toLowerCase()}...`}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="bg-slate-900/50 border-slate-700"
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isTyping}
                    className="gap-2"
                  >
                    {isTyping ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Enviar
                      </>
                    )}
                  </Button>
                </div>

                {/* Sugerencias rápidas */}
                <div className="grid grid-cols-2 gap-2">
                  {quickSuggestions.map((suggestion) => (
                    <Button
                      key={suggestion}
                      variant="outline"
                      size="sm"
                      onClick={() => setInputValue(suggestion)}
                      className="text-xs justify-start h-auto py-2 px-3 text-left hover:bg-slate-700"
                    >
                      <Sparkles className="h-3 w-3 mr-2 flex-shrink-0" />
                      {suggestion}
                    </Button>
                  ))}
                </div>
              </>
            ) : (
              <div className="space-y-6">
                {/* Simulación de escenario */}
                <div className="p-4 rounded-lg bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-white">Escenario: Reunión de Equipo</h4>
                    <Badge variant="secondary" className="bg-blue-900/30 text-blue-300">
                      Liderazgo
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-300 mb-4">
                    Eres el líder de un equipo que está atrasado en un proyecto importante. Tu equipo está desmotivado y hay conflictos internos. ¿Cómo manejas la situación?
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {simulationOptions.map((option) => (
                      <Button
                        key={option.id}
                        variant="outline"
                        onClick={() => handleSimulationChoice(option.id)}
                        disabled={simulationFeedback !== null}
                        className={cn(
                          "h-auto py-3 px-4 text-left justify-start hover:bg-slate-700",
                          simulationFeedback?.selectedOption === option.id && "ring-2 ring-blue-500"
                        )}
                      >
                        <div className="flex items-start gap-3">
                          <div className={cn(
                            "h-6 w-6 rounded-full flex items-center justify-center text-xs",
                            option.id === 1 && "bg-blue-900/30 text-blue-300",
                            option.id === 2 && "bg-green-900/30 text-green-300",
                            option.id === 3 && "bg-yellow-900/30 text-yellow-300",
                            option.id === 4 && "bg-red-900/30 text-red-300"
                          )}>
                            {option.id}
                          </div>
                          <span className="text-sm">{option.text}</span>
                        </div>
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Feedback de simulación */}
                {simulationFeedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-lg bg-gradient-to-r from-slate-800 to-slate-900/50 border border-slate-700"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <Lightbulb className="h-5 w-5 text-yellow-400" />
                      <h4 className="font-semibold text-white">Análisis del Mentor</h4>
                    </div>
                    <p className="text-sm text-slate-300 mb-4">
                      {simulationFeedback.feedback}
                    </p>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-3 rounded-lg bg-slate-900/50">
                        <div className="text-2xl font-bold text-green-400">
                          {simulationFeedback.score}/10
                        </div>
                        <div className="text-xs text-slate-400 mt-1">Puntuación</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-slate-900/50">
                        <div className="text-2xl font-bold text-blue-400">
                          {simulationFeedback.areas[0]}
                        </div>
                        <div className="text-xs text-slate-400 mt-1">Área Clave</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-slate-900/50">
                        <div className="text-2xl font-bold text-purple-400">
                          {simulationFeedback.improvement}%
                        </div>
                        <div className="text-xs text-slate-400 mt-1">Mejora</div>
                      </div>
                    </div>
                    <Button
                      onClick={resetSimulation}
                      variant="outline"
                      className="w-full mt-4 gap-2"
                    >
                      <RefreshCw className="h-4 w-4" />
                      Intentar otro escenario
                    </Button>
                  </motion.div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Panel derecho - Estadísticas y progreso */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-400" />
              Tu Progreso
            </CardTitle>
            <CardDescription>Rendimiento con mentores de IA</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Sesiones completadas</span>
                <span className="font-bold text-white">24</span>
              </div>
              <Progress value={80} className="h-2" />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Habilidades mejoradas</span>
                <span className="font-bold text-white">8/12</span>
              </div>
              <Progress value={66} className="h-2" />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Puntuación promedio</span>
                <span className="font-bold text-white">8.7</span>
              </div>
              <Progress value={87} className="h-2" />
            </div>

            <div className="pt-4 border-t border-slate-700">
              <h4 className="font-semibold text-white mb-3">Próximos objetivos</h4>
              <div className="space-y-3">
                {goals.map((goal) => (
                  <div key={goal.id} className="flex items-center gap-3 p-3 rounded-lg bg-slate-900/30">
                    <div className={cn(
                      "h-8 w-8 rounded-full flex items-center justify-center",
                      goal.completed ? "bg-green-900/30" : "bg-blue-900/30"
                    )}>
                      {goal.completed ? (
                        <Check className="h-4 w-4 text-green-400" />
                      ) : (
                        <Target className="h-4 w-4 text-blue-400" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">{goal.title}</p>
                      <p className="text-xs text-slate-400">{goal.description}</p>
                    </div>
                    <Badge variant={goal.completed ? "default" : "outline"}>
                      {goal.completed ? "Completado" : "En progreso"}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            <Button className="w-full gap-2" onClick={handleStartSession}>
              <Video className="h-4 w-4" />
              Iniciar sesión personalizada
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
