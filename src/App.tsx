import React from 'react';
import { User,BookOpen, Trophy, Zap, Target, Play, Star } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-slate-200">
      {/* Header */}
      <header className="bg-slate-700 text-white px-6 py-3 shadow-lg">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-slate-600 rounded-lg flex items-center justify-center border border-slate-500">
              <div className="w-6 h-6 bg-white rounded-sm opacity-90"></div>
            </div>
            <h1 href="http://localhost:5175/ "className="text-xl font-bold text-white">GyaanSagar</h1>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="text-right mr-2">
              <div className="font-semibold text-white">Praveen Kumar</div>
              <div className="text-sm text-slate-300 -mt-1">Grade 9</div>
            </div>
            <div className="w-10 h-10 bg-slate-600 rounded-full flex items-center justify-center border border-slate-500">
              <User size={18} className="text-slate-300" />
            </div>
            <div className="text-slate-400 ml-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Left Sidebar - Classes (Learning Quest) */}
          <div className="lg:col-span-1">
            <div className="bg-slate-700 rounded-2xl p-6 text-white">
              <div className="flex items-center space-x-3 mb-6">
                <Star className="w-6 h-6 text-yellow-400" />
                <h2 className="text-lg font-bold">Classes</h2>
              </div>
              
              <div className="space-y-4">
                {[
                  { level: 6, status: 'locked' },
                  { level: 7, status: 'locked' },
                  { level: 8, status: 'locked' },
                  { level: 9, status: 'current' },
                  { level: 10, status: 'locked' },
                  { level: 11, status: 'locked' },
                  { level: 12, status: 'locked' },
                ].map((item) => (
                  <div 
                    key={item.level}
                    className={`flex items-center space-x-3 p-3 rounded-lg ${
                      item.status === 'current' 
                        ? 'bg-slate-600 border border-green-400' 
                        : 'bg-slate-800'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                      item.status === 'current' 
                        ? 'bg-green-400 text-slate-900' 
                        : 'bg-slate-600 text-slate-400'
                    }`}>
                      {item.level}
                    </div>
                    <div>
                      <div className="font-semibold">Class {item.level}</div>
                      <div className="text-xs text-slate-400">
                        {item.status === 'current' ? 'Current Class' : 'Locked'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Middle Section - 2 Games */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-slate-800 mb-2">Your Learning Adventures</h1>
              <p className="text-slate-600">Choose your next quest and continue your journey!</p>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              {/* Game 1 - Math Challenge */}
              <div className="flex-1 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center space-x-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-semibold">Level 1</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-2">TrignoTower</h3>
                
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm text-slate-600 mb-2">
                    <span>Progress</span>
                    <span>78%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full" style={{width: '78%'}}></div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-6 text-sm">
                  <div className="flex items-center space-x-1 text-orange-500">
                    <Zap className="w-4 h-4" />
                    <span>2450 XP</span>
                  </div>
                  <div className="flex items-center space-x-1 text-green-500">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>45 hrs</span>
                  </div>
                </div>

                <button className="w-full bg-slate-600 hover:bg-slate-500 text-white font-semibold py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center space-x-2">
                  <Play className="w-4 h-4" />
                  <a href='http://localhost:3001'>Start Quest</a>
                </button>
              </div>

              {/* Game 2 - Physics */}
              <div className="flex-1 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-purple-500 rounded-2xl flex items-center justify-center">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center space-x-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-semibold">Level 10</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-2">Pendulum</h3>
                
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm text-slate-600 mb-2">
                    <span>Progress</span>
                    <span>65%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-purple-400 to-pink-500 h-2 rounded-full" style={{width: '65%'}}></div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-6 text-sm">
                  <div className="flex items-center space-x-1 text-orange-500">
                    <Zap className="w-4 h-4" />
                    <span>1890 XP</span>
                  </div>
                  <div className="flex items-center space-x-1 text-green-500">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>32 hrs</span>
                  </div>
                </div>

                <button className="w-full bg-slate-600 hover:bg-slate-500 text-white font-semibold py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center space-x-2">
                  <Play className="w-4 h-4" />
                  <a href='http://localhost:3005/'>Start Quest</a>
                </button>
              </div>
            </div>

            {/* Second Row of Games */}
            <div className="flex flex-col md:flex-row gap-6 mt-6">
              {/* Game 3 - Chemistry */}
              <div className="flex-1 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-red-500 rounded-2xl flex items-center justify-center">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center space-x-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-semibold">Level 1</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-2">Virtual ChemLab</h3>
                
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm text-slate-600 mb-2">
                    <span>Progress</span>
                    <span>59%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-red-400 to-orange-500 h-2 rounded-full" style={{width: '59%'}}></div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-6 text-sm">
                  <div className="flex items-center space-x-1 text-orange-500">
                    <Zap className="w-4 h-4" />
                    <span>1650 XP</span>
                  </div>
                  <div className="flex items-center space-x-1 text-green-500">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>28 hrs</span>
                  </div>
                </div>

                <button className="w-full bg-slate-600 hover:bg-slate-500 text-white font-semibold py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center space-x-2">
                  <Play className="w-4 h-4" />
                  <a href='http://localhost:8080/'>Start Quest</a>
                </button>
              </div>

              {/* Game 4 - Biology */}
              <div className="flex-1 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center space-x-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-semibold">Level 1</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-2">Plant vs Soil</h3>
                
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm text-slate-600 mb-2">
                    <span>Progress</span>
                    <span>82%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-400 to-teal-500 h-2 rounded-full" style={{width: '82%'}}></div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-6 text-sm">
                  <div className="flex items-center space-x-1 text-orange-500">
                    <Zap className="w-4 h-4" />
                    <span>2890 XP</span>
                  </div>
                  <div className="flex items-center space-x-1 text-green-500">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>52 hrs</span>
                  </div>
                </div>

                <button className="w-full bg-slate-600 hover:bg-slate-500 text-white font-semibold py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center space-x-2">
                  <Play className="w-4 h-4" />
                  <a href='http://localhost:5180/'>Start Quest</a>
                </button>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Adventure Stats */}
          <div className="lg:col-span-1">
            <div className="bg-slate-700 rounded-2xl p-6 text-white mb-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center">
                  <Trophy className="w-4 h-4 text-slate-900" />
                </div>
                <h2 className="text-lg font-bold">Adventure Stats</h2>
              </div>

              {/* Level Progress */}
              <div className="bg-slate-600 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">Level 12</span>
                  <span className="text-sm text-slate-300">2450 / 3000 XP</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full" style={{width: '82%'}}></div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-slate-800 rounded-lg p-3 text-center">
                  <div className="text-green-400 font-bold text-lg">7</div>
                  <div className="text-xs text-slate-400">Day Streak</div>
                </div>
                <div className="bg-slate-800 rounded-lg p-3 text-center">
                  <div className="text-yellow-400 font-bold text-lg">23</div>
                  <div className="text-xs text-slate-400">Achievements</div>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="font-semibold mb-3 flex items-center">
                  <Trophy className="w-4 h-4 mr-2 text-yellow-400" />
                  Badges Earned
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { name: 'Math Wizard', color: 'bg-blue-500' },
                    { name: 'Problem Solver', color: 'bg-green-500' },
                    { name: 'Speed Demon', color: 'bg-orange-500' },
                    { name: 'Perfectionist', color: 'bg-cyan-500' },
                    { name: 'Explorer', color: 'bg-slate-500' },
                    { name: 'Champion', color: 'bg-yellow-500' },
                  ].map((badge, index) => (
                    <div key={index} className={`${badge.color} rounded-lg p-2 text-center`}>
                      <Trophy className="w-4 h-4 mx-auto mb-1" />
                      <div className="text-xs font-medium">{badge.name.split(' ')[0]}</div>
                      <div className="text-xs opacity-80">{badge.name.split(' ')[1]}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Current Journey */}
            <div className="bg-slate-700 rounded-2xl p-6 text-white">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                  <Target className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold">Class 9 Learning</h3>
                  <div className="text-sm text-slate-400">Journey</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <Star className="w-6 h-6 text-yellow-400 mx-auto" />
                <div className="flex justify-center space-x-2">
                  <Star className="w-4 h-4 text-yellow-400" />
                  <Star className="w-4 h-4 text-slate-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;