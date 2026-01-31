'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Star, Users, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

export interface SkillGame {
  id: string;
  title: string;
  description: string;
  category: 'communication' | 'leadership' | 'technology' | 'creativity';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number; // in minutes
  players: number;
  rating: number;
  completed: boolean;
  progress: number; // 0-100
  imageUrl: string;
  color: string;
}

const skillGames: SkillGame[] = [
  {
    id: '1',
    title: 'Negotiation Simulator',
    description: 'Master the art of negotiation through realistic business scenarios and AI-powered opponents.',
    category: 'communication',
    difficulty: 'intermediate',
    estimatedTime: 25,
    players: 12450,
    rating: 4.8,
    completed: false,
    progress: 65,
    imageUrl: '/games/negotiation.jpg',
    color: 'bg-blue-500',
  },
  {
    id: '2',
    title: 'Code Quest',
    description: 'Solve programming puzzles and debug challenges in a fantasy-themed coding adventure.',
    category: 'technology',
    difficulty: 'advanced',
    estimatedTime: 45,
    players: 8920,
    rating: 4.9,
    completed: true,
    progress: 100,
    imageUrl: '/games/code-quest.jpg',
    color: 'bg-emerald-500',
  },
  {
    id: '3',
    title: 'Team Builder Challenge',
    description: 'Assemble and lead virtual teams through project milestones and conflict resolution.',
    category: 'leadership',
    difficulty: 'intermediate',
    estimatedTime: 30,
    players: 7560,
    rating: 4.6,
    completed: false,
    progress: 30,
    imageUrl: '/games/team-builder.jpg',
    color: 'bg-purple-500',
  },
  {
    id: '4',
    title: 'Design Sprint',
    description: 'Race against time to create innovative solutions using design thinking principles.',
    category: 'creativity',
    difficulty: 'beginner',
    estimatedTime: 20,
    players: 11230,
    rating: 4.7,
    completed: false,
    progress: 0,
    imageUrl: '/games/design-sprint.jpg',
    color: 'bg-pink-500',
  },
  {
    id: '5',
    title: 'Public Speaking Arena',
    description: 'Practice speeches with virtual audiences and receive instant feedback on delivery.',
    category: 'communication',
    difficulty: 'beginner',
    estimatedTime: 15,
    players: 15680,
    rating: 4.5,
    completed: false,
    progress: 45,
    imageUrl: '/games/public-speaking.jpg',
    color: 'bg-amber-500',
  },
  {
    id: '6',
    title: 'AI Prompt Master',
    description: 'Learn to craft effective prompts for AI assistants through interactive challenges.',
    category: 'technology',
    difficulty: 'intermediate',
    estimatedTime: 35,
    players: 5430,
    rating: 4.8,
    completed: false,
    progress: 80,
    imageUrl: '/games/ai-prompt.jpg',
    color: 'bg-indigo-500',
  },
];

const categoryColors: Record<SkillGame['category'], string> = {
  communication: 'bg-blue-100 text-blue-800 border-blue-200',
  leadership: 'bg-purple-100 text-purple-800 border-purple-200',
  technology: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  creativity: 'bg-pink-100 text-pink-800 border-pink-200',
};

const categoryLabels: Record<SkillGame['category'], string> = {
  communication: 'Communication',
  leadership: 'Leadership',
  technology: 'Technology',
  creativity: 'Creativity',
};

const difficultyColors: Record<SkillGame['difficulty'], string> = {
  beginner: 'bg-green-100 text-green-800 border-green-200',
  intermediate: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  advanced: 'bg-red-100 text-red-800 border-red-200',
};

const difficultyLabels: Record<SkillGame['difficulty'], string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

export default function SkillGamesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const visibleGames = 3;
  const maxIndex = skillGames.length - visibleGames;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!carouselRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - carouselRef.current.offsetLeft);
    setScrollLeft(carouselRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !carouselRef.current) return;
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    carouselRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleGameStart = (gameId: string) => {
    console.log('Starting game:', gameId);
    // In a real app, this would navigate to the game page
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Skill Games
          </h2>
          <p className="text-slate-300">
            Interactive games designed to develop real-world skills through engaging challenges
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={prevSlide}
            className="border-slate-700 hover:bg-slate-800 text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={nextSlide}
            className="border-slate-700 hover:bg-slate-800 text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div
        ref={carouselRef}
        className="relative overflow-hidden"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div
          className="flex transition-transform duration-300 ease-in-out gap-6"
          style={{
            transform: `translateX(-${currentIndex * (100 / visibleGames)}%)`,
          }}
        >
          {skillGames.map((game) => (
            <div
              key={game.id}
              className="flex-shrink-0"
              style={{ width: `calc((100% - ${(visibleGames - 1) * 1.5}rem) / ${visibleGames})` }}
            >
              <Card className="h-full overflow-hidden border-slate-700 bg-slate-800/50 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 hover:scale-[1.02]">
                <div className={`h-2 ${game.color}`} />
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between mb-2">
                    <Badge className={categoryColors[game.category]}>
                      {categoryLabels[game.category]}
                    </Badge>
                    <Badge variant="outline" className={difficultyColors[game.difficulty]}>
                      {difficultyLabels[game.difficulty]}
                    </Badge>
                  </div>
                  <CardTitle className="text-white text-xl">{game.title}</CardTitle>
                  <CardDescription className="text-slate-300">
                    {game.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pb-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1 text-slate-300">
                        <Clock className="h-4 w-4" />
                        <span>{game.estimatedTime} min</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-300">
                        <Users className="h-4 w-4" />
                        <span>{game.players.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-300">
                        <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                        <span>{game.rating}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-300">Progress</span>
                        <span className="text-white font-medium">{game.progress}%</span>
                      </div>
                      <Progress value={game.progress} className="h-2 bg-slate-700" />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full gap-2"
                    onClick={() => handleGameStart(game.id)}
                    disabled={game.completed}
                  >
                    <Play className="h-4 w-4" />
                    {game.completed ? 'Completed' : game.progress > 0 ? 'Continue' : 'Start Game'}
                  </Button>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center items-center gap-2 mt-8">
        {Array.from({ length: maxIndex + 1 }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex
                ? 'bg-white w-8'
                : 'bg-slate-600 hover:bg-slate-400'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
