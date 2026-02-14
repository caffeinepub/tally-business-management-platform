import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  GraduationCap, 
  BookOpen, 
  CheckCircle2, 
  Circle,
  Play,
  Award,
  TrendingUp,
  Clock,
  Target,
  ChevronRight,
  Star
} from 'lucide-react';
import { toast } from 'sonner';

interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  modules: Module[];
  progress: number;
  completed: boolean;
}

interface Module {
  id: string;
  title: string;
  type: 'video' | 'reading' | 'quiz' | 'interactive';
  duration: string;
  completed: boolean;
}

interface Quiz {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export default function TrainingCenter() {
  const [activeTab, setActiveTab] = useState('courses');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const courses: Course[] = [
    {
      id: '1',
      title: 'Getting Started with Tally',
      description: 'Learn the basics of using Tally for business management',
      duration: '2 hours',
      difficulty: 'beginner',
      progress: 75,
      completed: false,
      modules: [
        { id: '1-1', title: 'Introduction to Tally', type: 'video', duration: '15 min', completed: true },
        { id: '1-2', title: 'Dashboard Overview', type: 'reading', duration: '10 min', completed: true },
        { id: '1-3', title: 'Navigation Basics', type: 'interactive', duration: '20 min', completed: true },
        { id: '1-4', title: 'Getting Started Quiz', type: 'quiz', duration: '15 min', completed: false }
      ]
    },
    {
      id: '2',
      title: 'Inventory Management Mastery',
      description: 'Master inventory tracking, AI analysis, and AR measurements',
      duration: '3 hours',
      difficulty: 'intermediate',
      progress: 40,
      completed: false,
      modules: [
        { id: '2-1', title: 'Inventory Basics', type: 'video', duration: '20 min', completed: true },
        { id: '2-2', title: 'AI-Powered Analysis', type: 'video', duration: '25 min', completed: true },
        { id: '2-3', title: 'AR Measurements', type: 'interactive', duration: '30 min', completed: false },
        { id: '2-4', title: 'Barcode Scanning', type: 'reading', duration: '15 min', completed: false },
        { id: '2-5', title: 'Inventory Quiz', type: 'quiz', duration: '20 min', completed: false }
      ]
    },
    {
      id: '3',
      title: 'POS System Excellence',
      description: 'Learn to process transactions efficiently and manage sales',
      duration: '2.5 hours',
      difficulty: 'intermediate',
      progress: 0,
      completed: false,
      modules: [
        { id: '3-1', title: 'POS Overview', type: 'video', duration: '15 min', completed: false },
        { id: '3-2', title: 'Processing Transactions', type: 'interactive', duration: '30 min', completed: false },
        { id: '3-3', title: 'Payment Methods', type: 'reading', duration: '20 min', completed: false },
        { id: '3-4', title: 'Aloha POS Features', type: 'video', duration: '25 min', completed: false },
        { id: '3-5', title: 'POS Quiz', type: 'quiz', duration: '20 min', completed: false }
      ]
    },
    {
      id: '4',
      title: 'Advanced Analytics & Reporting',
      description: 'Unlock insights with advanced analytics and custom reports',
      duration: '4 hours',
      difficulty: 'advanced',
      progress: 0,
      completed: false,
      modules: [
        { id: '4-1', title: 'Analytics Dashboard', type: 'video', duration: '25 min', completed: false },
        { id: '4-2', title: 'Sales Analytics', type: 'video', duration: '30 min', completed: false },
        { id: '4-3', title: 'Custom Reports', type: 'interactive', duration: '45 min', completed: false },
        { id: '4-4', title: 'Data Export', type: 'reading', duration: '20 min', completed: false },
        { id: '4-5', title: 'Analytics Quiz', type: 'quiz', duration: '25 min', completed: false }
      ]
    },
    {
      id: '5',
      title: 'Enterprise Features Deep Dive',
      description: 'Master ERP-inspired features and enterprise integrations',
      duration: '5 hours',
      difficulty: 'advanced',
      progress: 0,
      completed: false,
      modules: [
        { id: '5-1', title: 'Modular Dashboard', type: 'video', duration: '30 min', completed: false },
        { id: '5-2', title: 'Workflow Automation', type: 'video', duration: '35 min', completed: false },
        { id: '5-3', title: 'Microsoft & Google Integration', type: 'interactive', duration: '40 min', completed: false },
        { id: '5-4', title: 'Enhanced Permissions', type: 'reading', duration: '25 min', completed: false },
        { id: '5-5', title: 'Industry Modules', type: 'video', duration: '30 min', completed: false },
        { id: '5-6', title: 'Enterprise Quiz', type: 'quiz', duration: '30 min', completed: false }
      ]
    }
  ];

  const sampleQuiz: Quiz[] = [
    {
      id: 'q1',
      question: 'What is the primary purpose of the Unified Dashboard?',
      options: [
        'To manage inventory only',
        'To provide a comprehensive business overview with real-time metrics',
        'To process transactions',
        'To manage employees'
      ],
      correctAnswer: 1
    },
    {
      id: 'q2',
      question: 'Which feature allows you to work without internet connectivity?',
      options: [
        'Demo Mode',
        'Kiosk Mode',
        'Offline Sync',
        'Training Center'
      ],
      correctAnswer: 2
    },
    {
      id: 'q3',
      question: 'What does the AI-powered analysis feature help with?',
      options: [
        'Only barcode scanning',
        'Text extraction, weight estimation, and language detection',
        'Only image storage',
        'Only inventory counting'
      ],
      correctAnswer: 1
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-success/10 text-success border-success/30';
      case 'intermediate': return 'bg-warning/10 text-warning border-warning/30';
      case 'advanced': return 'bg-destructive/10 text-destructive border-destructive/30';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getModuleIcon = (type: string) => {
    switch (type) {
      case 'video': return <Play className="h-4 w-4" />;
      case 'reading': return <BookOpen className="h-4 w-4" />;
      case 'quiz': return <Target className="h-4 w-4" />;
      case 'interactive': return <TrendingUp className="h-4 w-4" />;
      default: return <Circle className="h-4 w-4" />;
    }
  };

  const handleQuizAnswer = (questionId: string, answerIndex: number) => {
    setQuizAnswers({ ...quizAnswers, [questionId]: answerIndex });
  };

  const submitQuiz = () => {
    const correctAnswers = sampleQuiz.filter(
      (q) => quizAnswers[q.id] === q.correctAnswer
    ).length;
    const score = (correctAnswers / sampleQuiz.length) * 100;
    
    setQuizSubmitted(true);
    
    if (score >= 70) {
      toast.success(`Quiz passed! Score: ${score.toFixed(0)}%`);
    } else {
      toast.error(`Quiz failed. Score: ${score.toFixed(0)}%. Try again!`);
    }
  };

  const renderCourseList = () => (
    <div className="space-y-4">
      {courses.map((course) => (
        <Card 
          key={course.id}
          className="cursor-pointer hover:border-primary/50 transition-all hover:shadow-lg"
          onClick={() => setSelectedCourse(course)}
        >
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <CardTitle className="text-xl">{course.title}</CardTitle>
                  {course.completed && (
                    <Badge className="bg-success text-white">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      Completed
                    </Badge>
                  )}
                </div>
                <CardDescription>{course.description}</CardDescription>
                <div className="flex items-center gap-4 mt-3">
                  <Badge variant="outline" className={getDifficultyColor(course.difficulty)}>
                    {course.difficulty}
                  </Badge>
                  <Badge variant="outline">
                    <Clock className="h-3 w-3 mr-1" />
                    {course.duration}
                  </Badge>
                  <Badge variant="outline">
                    {course.modules.length} modules
                  </Badge>
                </div>
              </div>
              <ChevronRight className="h-6 w-6 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-semibold">{course.progress}%</span>
              </div>
              <Progress value={course.progress} />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderCourseDetail = () => {
    if (!selectedCourse) return null;

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={() => setSelectedCourse(null)}>
            ← Back to Courses
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">{selectedCourse.title}</CardTitle>
            <CardDescription>{selectedCourse.description}</CardDescription>
            <div className="flex items-center gap-3 mt-4">
              <Badge variant="outline" className={getDifficultyColor(selectedCourse.difficulty)}>
                {selectedCourse.difficulty}
              </Badge>
              <Badge variant="outline">
                <Clock className="h-3 w-3 mr-1" />
                {selectedCourse.duration}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 mb-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Course Progress</span>
                <span className="font-semibold">{selectedCourse.progress}%</span>
              </div>
              <Progress value={selectedCourse.progress} />
            </div>

            <Separator className="my-6" />

            <h3 className="font-semibold text-lg mb-4">Course Modules</h3>
            <div className="space-y-3">
              {selectedCourse.modules.map((module) => (
                <div
                  key={module.id}
                  className="flex items-center justify-between p-4 rounded-lg border hover:border-primary/50 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                      module.completed ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'
                    }`}>
                      {module.completed ? <CheckCircle2 className="h-5 w-5" /> : getModuleIcon(module.type)}
                    </div>
                    <div>
                      <p className="font-medium">{module.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {module.type}
                        </Badge>
                        <span className="text-sm text-muted-foreground">{module.duration}</span>
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant={module.completed ? 'outline' : 'default'}>
                    {module.completed ? 'Review' : 'Start'}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderQuiz = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Sample Quiz: Getting Started</CardTitle>
          <CardDescription>Test your knowledge of Tally basics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {sampleQuiz.map((question, qIndex) => (
              <div key={question.id} className="space-y-3">
                <p className="font-semibold">
                  {qIndex + 1}. {question.question}
                </p>
                <div className="space-y-2">
                  {question.options.map((option, oIndex) => (
                    <button
                      key={oIndex}
                      onClick={() => handleQuizAnswer(question.id, oIndex)}
                      disabled={quizSubmitted}
                      className={`w-full text-left p-3 rounded-lg border transition-all ${
                        quizAnswers[question.id] === oIndex
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      } ${
                        quizSubmitted && oIndex === question.correctAnswer
                          ? 'border-success bg-success/5'
                          : ''
                      } ${
                        quizSubmitted && quizAnswers[question.id] === oIndex && oIndex !== question.correctAnswer
                          ? 'border-destructive bg-destructive/5'
                          : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${
                          quizAnswers[question.id] === oIndex
                            ? 'border-primary bg-primary'
                            : 'border-border'
                        }`}>
                          {quizAnswers[question.id] === oIndex && (
                            <div className="h-2 w-2 rounded-full bg-white" />
                          )}
                        </div>
                        <span>{option}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {!quizSubmitted ? (
              <Button 
                className="w-full" 
                onClick={submitQuiz}
                disabled={Object.keys(quizAnswers).length !== sampleQuiz.length}
              >
                Submit Quiz
              </Button>
            ) : (
              <Button 
                className="w-full" 
                variant="outline"
                onClick={() => {
                  setQuizAnswers({});
                  setQuizSubmitted(false);
                }}
              >
                Retake Quiz
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderProgress = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Your Learning Progress</CardTitle>
          <CardDescription>Track your training achievements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-lg border bg-card text-center">
              <Award className="h-8 w-8 mx-auto mb-2 text-primary" />
              <p className="text-2xl font-bold">2</p>
              <p className="text-sm text-muted-foreground">Courses Completed</p>
            </div>
            <div className="p-4 rounded-lg border bg-card text-center">
              <Star className="h-8 w-8 mx-auto mb-2 text-warning" />
              <p className="text-2xl font-bold">85%</p>
              <p className="text-sm text-muted-foreground">Average Score</p>
            </div>
            <div className="p-4 rounded-lg border bg-card text-center">
              <Clock className="h-8 w-8 mx-auto mb-2 text-accent" />
              <p className="text-2xl font-bold">12h</p>
              <p className="text-sm text-muted-foreground">Time Invested</p>
            </div>
          </div>

          <Separator className="my-6" />

          <h3 className="font-semibold mb-4">Recent Achievements</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-lg border">
              <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
                <Award className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="font-medium">Inventory Master</p>
                <p className="text-sm text-muted-foreground">Completed Inventory Management course</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg border">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Star className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">Perfect Score</p>
                <p className="text-sm text-muted-foreground">Scored 100% on Getting Started quiz</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center shadow-tech">
          <GraduationCap className="h-7 w-7 text-white" />
        </div>
        <div>
          <h2 className="text-3xl font-bold">Training Center</h2>
          <p className="text-muted-foreground">Interactive guides, quizzes, and progress tracking for staff</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="quiz">Practice Quiz</TabsTrigger>
          <TabsTrigger value="progress">My Progress</TabsTrigger>
        </TabsList>

        <TabsContent value="courses" className="mt-6">
          {selectedCourse ? renderCourseDetail() : renderCourseList()}
        </TabsContent>

        <TabsContent value="quiz" className="mt-6">
          {renderQuiz()}
        </TabsContent>

        <TabsContent value="progress" className="mt-6">
          {renderProgress()}
        </TabsContent>
      </Tabs>
    </div>
  );
}
