import Register from "./pages/Register";
import GithubAnalyzer from "./pages/GithubAnalyzer";
import AIChat from "./pages/AIChat";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CodeGenerator from "./pages/CodeGenerator";

import MainLayout from "./components/layout/MainLayout";
import BugFixer from "./pages/BugFixer";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import SQLGenerator from "./pages/SQLGenerator";
import ResumeHistory from "./pages/ResumeHistory";
import ResumeReport from "./pages/ResumeReport";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {

  return (

    <BrowserRouter>

      <Routes>


        {/* Login */}
        <Route
          path="/"
          element={<Login />}
        />

        <Route path="/register" element={<Register />} />


        {/* Dashboard */}
        <Route
path="/dashboard"
element={
  <ProtectedRoute>
    <MainLayout>
      <Dashboard />
    </MainLayout>
  </ProtectedRoute>
}
/>
       <Route
path="/code-generator"
element={
<ProtectedRoute>
  <MainLayout>
    <CodeGenerator />
  </MainLayout>
</ProtectedRoute>
}
/>

<Route
path="/bug-fixer"
element={
<ProtectedRoute>
  <MainLayout>
    <BugFixer />
  </MainLayout>
</ProtectedRoute>
}
/> 


<Route
path="/resume"
element={
<ProtectedRoute>
  <MainLayout>
    <ResumeAnalyzer />
  </MainLayout>
</ProtectedRoute>
}
/>


<Route
path="/sql"
element={
<ProtectedRoute>
  <MainLayout>
    <SQLGenerator />
  </MainLayout>
</ProtectedRoute>
}
/>


        <Route
path="/github"
element={
<ProtectedRoute>
  <MainLayout>
    <GithubAnalyzer />
  </MainLayout>
</ProtectedRoute>
}
/>

       <Route
path="/chat"
element={
<ProtectedRoute>
  <MainLayout>
    <AIChat />
  </MainLayout>
</ProtectedRoute>
}
/>



<Route
path="/resume-history"
element={
<ProtectedRoute>
  <MainLayout>
    <ResumeHistory />
  </MainLayout>
</ProtectedRoute>
}
/>


<Route
path="/resume-report"
element={
<ProtectedRoute>
  <MainLayout>
    <ResumeReport />
  </MainLayout>
</ProtectedRoute>
}
/>

<Route 
path="/resume-analyzer"
element={
<MainLayout>
<ResumeAnalyzer/>
</MainLayout>
}
/>


<Route 
path="/sql-generator"
element={
<MainLayout>
<SQLGenerator/>
</MainLayout>
}
/>


      </Routes>

    </BrowserRouter>

  );

}


export default App;