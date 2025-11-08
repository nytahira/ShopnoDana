import { Card } from './ui/card';
import { Smartphone, Monitor } from 'lucide-react';

export function Wireframes() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-gray-900">Wireframes</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Low-fidelity wireframes showing key screens and layout structure
        </p>
      </div>

      {/* Mobile First Approach */}
      <Card className="p-8 bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
        <div className="flex items-start gap-4">
          <Smartphone className="w-12 h-12 text-blue-600 shrink-0" />
          <div>
            <h2 className="text-blue-900 mb-3">Mobile-First Design</h2>
            <p className="text-blue-800">
              Wireframes prioritize mobile experience since most students in Bangladesh access learning through smartphones. 
              Desktop views provide enhanced features for teachers and administrators.
            </p>
          </div>
        </div>
      </Card>

      {/* Student Wireframes */}
      <div>
        <h2 className="text-gray-900 mb-6">Student Interface Wireframes</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Login Screen */}
          <Card className="p-4 bg-white">
            <div className="text-xs text-gray-500 mb-3">01 - Login/Register</div>
            <div className="border-2 border-gray-300 rounded-lg p-6 bg-gray-50 aspect-[9/16]">
              <div className="space-y-6">
                <div className="w-16 h-16 bg-blue-200 rounded-lg mx-auto"></div>
                <div className="text-center">
                  <div className="h-6 bg-gray-300 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3 mx-auto"></div>
                </div>
                <div className="space-y-3">
                  <div className="h-12 bg-gray-200 rounded"></div>
                  <div className="h-12 bg-gray-200 rounded"></div>
                  <div className="h-12 bg-blue-400 rounded"></div>
                </div>
              </div>
            </div>
          </Card>

          {/* Home Dashboard */}
          <Card className="p-4 bg-white">
            <div className="text-xs text-gray-500 mb-3">02 - Home Dashboard</div>
            <div className="border-2 border-gray-300 rounded-lg p-4 bg-gray-50 aspect-[9/16]">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                  <div className="flex gap-2">
                    <div className="w-6 h-6 bg-gray-200 rounded"></div>
                    <div className="w-6 h-6 bg-gray-200 rounded"></div>
                  </div>
                </div>
                <div className="h-6 bg-gray-300 rounded w-1/2"></div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-24 bg-green-200 rounded-lg"></div>
                  <div className="h-24 bg-blue-200 rounded-lg"></div>
                  <div className="h-24 bg-purple-200 rounded-lg"></div>
                  <div className="h-24 bg-orange-200 rounded-lg"></div>
                </div>
                <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                <div className="space-y-2">
                  <div className="h-16 bg-gray-100 rounded border border-gray-300"></div>
                  <div className="h-16 bg-gray-100 rounded border border-gray-300"></div>
                </div>
              </div>
            </div>
          </Card>

          {/* Course View */}
          <Card className="p-4 bg-white">
            <div className="text-xs text-gray-500 mb-3">03 - Course View</div>
            <div className="border-2 border-gray-300 rounded-lg p-4 bg-gray-50 aspect-[9/16]">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gray-300 rounded"></div>
                  <div className="h-4 bg-gray-300 rounded flex-1"></div>
                </div>
                <div className="h-8 bg-gray-300 rounded"></div>
                <div className="h-2 bg-gray-200 rounded"></div>
                <div className="space-y-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-white rounded border border-gray-300">
                      <div className="w-12 h-12 bg-blue-200 rounded"></div>
                      <div className="flex-1 space-y-1">
                        <div className="h-3 bg-gray-300 rounded"></div>
                        <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Lesson View */}
          <Card className="p-4 bg-white">
            <div className="text-xs text-gray-500 mb-3">04 - Lesson View</div>
            <div className="border-2 border-gray-300 rounded-lg p-4 bg-gray-50 aspect-[9/16]">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gray-300 rounded"></div>
                  <div className="h-4 bg-gray-300 rounded flex-1"></div>
                </div>
                <div className="h-40 bg-gray-300 rounded-lg flex items-center justify-center">
                  <div className="w-12 h-12 bg-white/50 rounded-full"></div>
                </div>
                <div className="h-6 bg-gray-300 rounded"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-10 bg-gray-200 rounded border border-gray-300"></div>
                  <div className="h-10 bg-blue-400 rounded"></div>
                </div>
              </div>
            </div>
          </Card>

          {/* Progress View */}
          <Card className="p-4 bg-white">
            <div className="text-xs text-gray-500 mb-3">05 - Progress Tracking</div>
            <div className="border-2 border-gray-300 rounded-lg p-4 bg-gray-50 aspect-[9/16]">
              <div className="space-y-4">
                <div className="h-6 bg-gray-300 rounded w-1/2"></div>
                <div className="flex gap-4">
                  <div className="flex-1 h-24 bg-green-200 rounded-lg"></div>
                  <div className="flex-1 h-24 bg-blue-200 rounded-lg"></div>
                </div>
                <div className="h-32 bg-gray-200 rounded-lg"></div>
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-white rounded border border-gray-300">
                      <div className="h-3 bg-gray-300 rounded w-1/3"></div>
                      <div className="h-3 bg-green-400 rounded w-16"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Messages View */}
          <Card className="p-4 bg-white">
            <div className="text-xs text-gray-500 mb-3">06 - Messages/Notifications</div>
            <div className="border-2 border-gray-300 rounded-lg p-4 bg-gray-50 aspect-[9/16]">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-6 bg-gray-300 rounded w-1/3"></div>
                  <div className="w-6 h-6 bg-gray-200 rounded"></div>
                </div>
                <div className="space-y-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-white rounded border border-gray-300">
                      <div className="w-10 h-10 bg-blue-200 rounded-full shrink-0"></div>
                      <div className="flex-1 space-y-1">
                        <div className="h-3 bg-gray-300 rounded"></div>
                        <div className="h-2 bg-gray-200 rounded"></div>
                        <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Teacher Dashboard Wireframe */}
      <div>
        <h2 className="text-gray-900 mb-6">Teacher Dashboard Wireframes</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-4 bg-white">
            <div className="text-xs text-gray-500 mb-3">Teacher Dashboard - Desktop</div>
            <div className="border-2 border-gray-300 rounded-lg p-6 bg-gray-50 aspect-video">
              <div className="flex gap-4 h-full">
                <div className="w-16 bg-gray-200 rounded space-y-2 p-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-full h-12 bg-gray-300 rounded"></div>
                  ))}
                </div>
                <div className="flex-1 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="h-6 bg-gray-300 rounded w-1/4"></div>
                    <div className="flex gap-2">
                      <div className="w-8 h-8 bg-gray-200 rounded"></div>
                      <div className="w-8 h-8 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="h-20 bg-blue-200 rounded-lg"></div>
                    <div className="h-20 bg-green-200 rounded-lg"></div>
                    <div className="h-20 bg-purple-200 rounded-lg"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 flex-1">
                    <div className="bg-white rounded border border-gray-300 p-3 space-y-2">
                      <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                      <div className="space-y-1">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="h-8 bg-gray-100 rounded"></div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-white rounded border border-gray-300 p-3">
                      <div className="h-4 bg-gray-300 rounded w-1/2 mb-2"></div>
                      <div className="h-32 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-white">
            <div className="text-xs text-gray-500 mb-3">Parent Dashboard - Mobile</div>
            <div className="border-2 border-gray-300 rounded-lg p-4 bg-gray-50 aspect-[9/16] max-w-xs mx-auto">
              <div className="space-y-4">
                <div className="h-6 bg-gray-300 rounded w-2/3"></div>
                <div className="h-20 bg-blue-200 rounded-lg"></div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-16 bg-green-200 rounded"></div>
                  <div className="h-16 bg-purple-200 rounded"></div>
                </div>
                <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-16 bg-white rounded border border-gray-300 p-2 space-y-1">
                      <div className="h-2 bg-gray-300 rounded"></div>
                      <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Design Annotations */}
      <Card className="p-8 bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
        <h2 className="text-yellow-900 mb-6">Wireframe Annotations</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-yellow-900">Layout Principles</h3>
            <ul className="space-y-2 text-yellow-800">
              <li className="flex items-start gap-2">
                <span className="shrink-0">•</span>
                <span>Large touch targets (minimum 44px) for easy interaction</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="shrink-0">•</span>
                <span>Bottom navigation for thumb-friendly mobile access</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="shrink-0">•</span>
                <span>Clear visual hierarchy with consistent spacing</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="shrink-0">•</span>
                <span>Offline-first indicators throughout the interface</span>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-yellow-900">Accessibility Features</h3>
            <ul className="space-y-2 text-yellow-800">
              <li className="flex items-start gap-2">
                <span className="shrink-0">•</span>
                <span>High contrast text for readability</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="shrink-0">•</span>
                <span>Icons paired with text labels</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="shrink-0">•</span>
                <span>Simple, linear navigation flow</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="shrink-0">•</span>
                <span>Progress indicators for all processes</span>
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
