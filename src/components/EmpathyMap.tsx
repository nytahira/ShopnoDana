import { Card } from './ui/card';

export function EmpathyMap() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-gray-900">Empathy Map</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Understanding the perspective of students in remote areas of Bangladesh with limited ICT access and poor connectivity
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Says */}
        <Card className="p-8 bg-blue-50 border-blue-200">
          <h2 className="text-blue-900 mb-6">SAYS</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-blue-600 shrink-0">•</span>
              <span className="text-blue-800">"Our internet is too slow, data gets wasted"</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 shrink-0">•</span>
              <span className="text-blue-800">"I need unlimited data to learn online"</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 shrink-0">•</span>
              <span className="text-blue-800">"Tuition is difficult for my parents to afford"</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 shrink-0">•</span>
              <span className="text-blue-800">"I don't know how to use complex apps"</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 shrink-0">•</span>
              <span className="text-blue-800">"We don't have good teachers in our area"</span>
            </li>
          </ul>
        </Card>

        {/* Thinks */}
        <Card className="p-8 bg-teal-50 border-teal-200">
          <h2 className="text-teal-900 mb-6">THINKS</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-teal-600 shrink-0">•</span>
              <span className="text-teal-800">"Data costs are too high for regular learning"</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-teal-600 shrink-0">•</span>
              <span className="text-teal-800">"I need offline access to study anytime"</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-teal-600 shrink-0">•</span>
              <span className="text-teal-800">"Will I be able to complete the whole syllabus?"</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-teal-600 shrink-0">•</span>
              <span className="text-teal-800">"How can I track my progress?"</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-teal-600 shrink-0">•</span>
              <span className="text-teal-800">"My parents want to know how I'm doing"</span>
            </li>
          </ul>
        </Card>

        {/* Does */}
        <Card className="p-8 bg-green-50 border-green-200">
          <h2 className="text-green-900 mb-6">DOES</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-green-600 shrink-0">•</span>
              <span className="text-green-800">Downloads videos when WiFi is available</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 shrink-0">•</span>
              <span className="text-green-800">Watches video lessons multiple times</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 shrink-0">•</span>
              <span className="text-green-800">Accesses guided courses when connection is stable</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 shrink-0">•</span>
              <span className="text-green-800">Tries to follow complex navigation with difficulty</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 shrink-0">•</span>
              <span className="text-green-800">Shares progress updates with parents manually</span>
            </li>
          </ul>
        </Card>

        {/* Feels */}
        <Card className="p-8 bg-rose-50 border-rose-200">
          <h2 className="text-rose-900 mb-6">FEELS</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-rose-600 shrink-0">•</span>
              <span className="text-rose-800">Frustrated with slow connections and buffering</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-rose-600 shrink-0">•</span>
              <span className="text-rose-800">Wants expert guidance and support</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-rose-600 shrink-0">•</span>
              <span className="text-rose-800">Anxious about completing the syllabus on time</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-rose-600 shrink-0">•</span>
              <span className="text-rose-800">Overwhelmed by complicated interfaces</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-rose-600 shrink-0">•</span>
              <span className="text-rose-800">Worried about the financial burden on family</span>
            </li>
          </ul>
        </Card>
      </div>

      {/* User Persona */}
      <Card className="p-8 bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
        <h2 className="text-purple-900 mb-6">User Persona</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div>
              <h3 className="text-purple-900 mb-2">Rahima, 15 years old</h3>
              <p className="text-purple-800">Class 10 student from a rural area in Sylhet</p>
            </div>
            <div className="space-y-2">
              <p className="text-purple-800"><span>Background:</span> Lives in a remote village with limited internet access</p>
              <p className="text-purple-800"><span>Technology:</span> Uses a basic smartphone shared with siblings</p>
              <p className="text-purple-800"><span>Goals:</span> Complete SSC exam preparation, understand difficult science topics</p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <h3 className="text-purple-900 mb-2">Pain Points</h3>
              <ul className="space-y-2">
                <li className="text-purple-800">• Limited mobile data (1-2 GB/month)</li>
                <li className="text-purple-800">• Unstable internet connection</li>
                <li className="text-purple-800">• No qualified ICT or Science teachers nearby</li>
                <li className="text-purple-800">• Family cannot afford expensive tuition</li>
                <li className="text-purple-800">• Needs simple, easy-to-navigate interface</li>
              </ul>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
