import React, { useState, useEffect } from "react";
import { THEMES } from "./constants";
import { NavigationSidebar } from "./components/NavigationSidebar";
import { TopNavigation } from "./components/TopNavigation";
import { StudentListView } from "./components/StudentListView";
import { AdvancedSettingsView } from "./components/AdvancedSettingsView";
import { Workspace } from "./components/Workspace";
import { ResultModal } from "./components/ResultModal";
import { WelcomeModal } from "./components/WelcomeModal";
import { handlePrintReport, handlePrintReceipt } from "./utils/printUtils";
import { useClassManager } from "./hooks/useClassManager";
import { useEvaluation } from "./hooks/useEvaluation";
import { GraduationCap, Lock, Check, Star, Triangle, Phone } from "lucide-react";

const App = () => {
  // --- UI Layout State ---
  const [focusMode, setFocusMode] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [activeNav, setActiveNav] = useState(0);

  // --- Custom Hooks ---
  const classManager = useClassManager();

  const evaluation = useEvaluation({
    onEvaluationComplete: classManager.addOrUpdateEvaluation,
    studentList: classManager.studentList,
    studentClass: classManager.studentClass,
    assignmentTopic: classManager.assignmentTopic,
    assignmentGenre: classManager.assignmentGenre,
    assignmentRubric: classManager.assignmentRubric,
    assessmentType: classManager.assessmentType,
    assessmentPeriod: classManager.assessmentPeriod,
    maxScore: classManager.maxScore,
    setAssignmentRubric: classManager.setAssignmentRubric,
    // Usage Logic
    usageLimit: classManager.usageLimit,
    usageCount: classManager.usageCount,
    incrementUsage: classManager.incrementUsage,
  });

  // --- Effect to trigger Welcome Modal ---
  useEffect(() => {
    if (classManager.studentList.length === 0) {
      setShowWelcome(true);
    }
  }, [classManager.studentList.length]);

  // --- Integration Handlers ---
  const onSelectStudent = (index: number) => {
    const name = classManager.studentList[index];
    const existingRecord = classManager.savedEvaluations.find(
      (r) => r.studentName.toLowerCase().trim() === name.toLowerCase().trim(),
    );
    evaluation.handleStudentSelect(index, existingRecord);
    setActiveNav(3);
  };

  const onResetFullData = () => {
    classManager.handleResetData(() => {
      evaluation.resetEvaluationState();
      setShowWelcome(true);
    });
  };

  const onPrintCurrent = (ecoMode: boolean) => {
    const studentName =
      evaluation.selectedStudentIndex >= 0
        ? classManager.studentList[evaluation.selectedStudentIndex]
        : "";
    if (evaluation.result && studentName) {
      handlePrintReceipt(
        evaluation.result,
        studentName,
        classManager.studentClass,
        classManager.schoolLogo,
        classManager.schoolName,
        classManager.schoolYear,
        classManager.assignmentTopic,
        classManager.teacherName,
        classManager.currentTheme,
        ecoMode,
      );
    }
  };

  const onPrintClassReport = () => {
    handlePrintReport(
      classManager.savedEvaluations,
      classManager.studentClass,
      classManager.schoolName,
      classManager.schoolYear,
      classManager.teacherName,
      classManager.currentTheme,
    );
  };

  const currentThemeConfig = THEMES[classManager.currentTheme];

  if (focusMode) {
    return (
      <div className="flex h-screen bg-white overflow-hidden font-sans relative">
         <Workspace
            activeNav={activeNav}
            setActiveNav={setActiveNav}
            focusMode={focusMode}
            setFocusMode={setFocusMode}
            assignmentGenre={classManager.assignmentGenre}
            setAssignmentGenre={classManager.setAssignmentGenre}
            assignmentTopic={classManager.assignmentTopic}
            setAssignmentTopic={classManager.setAssignmentTopic}
            assignmentRubric={classManager.assignmentRubric}
            setAssignmentRubric={classManager.setAssignmentRubric}
            assessmentType={classManager.assessmentType}
            setAssessmentType={classManager.setAssessmentType}
            assessmentPeriod={classManager.assessmentPeriod}
            setAssessmentPeriod={classManager.setAssessmentPeriod}
            maxScore={classManager.maxScore}
            setMaxScore={classManager.setMaxScore}
            writingMode={classManager.writingMode}
            setWritingMode={classManager.setWritingMode}
            gradeLevel={classManager.gradeLevel}
            setGradeLevel={classManager.setGradeLevel}
            validationErrors={evaluation.validationErrors}
            setValidationErrors={evaluation.setValidationErrors}
            studentName={
              evaluation.selectedStudentIndex >= 0
                ? classManager.studentList[evaluation.selectedStudentIndex]
                : ""
            }
            studentClass={classManager.studentClass}
            hasStudentSelected={evaluation.selectedStudentIndex >= 0}
            essayContent={evaluation.essayContent}
            setEssayContent={evaluation.setEssayContent}
            handleFileUpload={evaluation.handleFileUpload}
            attachedFile={evaluation.attachedFile}
            removeAttachedFile={evaluation.removeAttachedFile}
            selectedImages={evaluation.selectedImages}
            setSelectedImages={evaluation.setSelectedImages}
            handleOCR={evaluation.handleOCR}
            handleGrade={evaluation.handleGrade}
            loading={evaluation.loading}
            error={evaluation.error}
            themeConfig={currentThemeConfig}
            handleRubricFileUpload={evaluation.handleRubricFileUpload}
            isRubricScanning={evaluation.isRubricScanning}
            handleMatrixFileUpload={evaluation.handleMatrixFileUpload}
            isMatrixScanning={evaluation.isMatrixScanning}
            // Result & Print Props
            currentResult={evaluation.result}
            showResultModal={evaluation.showResultModal}
            setShowResultModal={evaluation.setShowResultModal}
            savedEvaluations={classManager.savedEvaluations}
            onPrintIndividual={onPrintCurrent}
            onPrintReport={onPrintClassReport}
            onExportData={classManager.handleExportData}
            // Result Editing Props
            onSaveAndLock={evaluation.handleSaveRecord}
            isLocked={evaluation.isResultLocked}
            setIsLocked={evaluation.setIsResultLocked}
            updateFeedback={evaluation.updateFeedback}
            updateEvaluationRow={evaluation.updateEvaluationRow}
            updateScores={evaluation.updateScores}
            // Metadata for printing/preview
            schoolName={classManager.schoolName}
            schoolYear={classManager.schoolYear}
            teacherName={classManager.teacherName}
            schoolLogo={classManager.schoolLogo}
            currentThemeKey={classManager.currentTheme}
            authorInfo={{
              name: classManager.teacherName,
              org: classManager.schoolName,
              hotline: "091 696 3688",
            }}
          />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans flex-row">
      {/* --------------------- */}
      {/* CỘT TRÁI (LEFT STACK) */}
      {/* --------------------- */}
      <div className="w-1/5 min-w-[260px] max-w-[320px] h-full flex flex-col border-r border-gray-200 bg-slate-50 shadow-sm z-30 flex-shrink-0 relative">
        {/* Ô THÔNG TIN TÁC GIẢ */}
        <div
          className="flex flex-col items-center justify-center relative flex-shrink-0 border-b border-gray-200 bg-slate-50 pb-4 z-20"
        >
          {/* Card Wrapper container */}
          <div className="w-[90%] rounded-[24px] shadow-lg flex flex-col items-center pt-5 pb-3 px-2.5 relative mt-6 border-b-2" style={{ backgroundColor: currentThemeConfig.primary, borderColor: currentThemeConfig.chart[0] || 'rgba(0,0,0,0.3)' }}>
            {/* Top Pill / Badge */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 font-black uppercase text-[11px] px-4 py-1.5 rounded-full shadow-md whitespace-nowrap border-b-[3px] flex items-center gap-1.5 z-10" style={{ backgroundColor: currentThemeConfig.secondary, color: currentThemeConfig.primary, borderColor: currentThemeConfig.border }}>
               THÔNG TIN TÁC GIẢ <Star size={12} fill="currentColor" strokeWidth={0} /> <Triangle size={10} fill="currentColor" strokeWidth={0} className="rotate-180" />
            </div>
            
            {/* Stars */}
            <div className="flex gap-2 mb-2 text-yellow-400 mt-1 opacity-90">
              <Star size={14} />
              <Star size={14} />
              <Star size={14} />
            </div>

            {/* Content card */}
            <div className="w-full rounded-[14px] border-b-2 p-2 py-3 flex flex-col items-center shadow-inner relative overflow-hidden" style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)', borderColor: 'rgba(0,0,0,0.2)' }}>
               {/* Shine effect */}
               <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/5 opacity-50 pointer-events-none rounded-t-[14px]"></div>
               
               <div className="font-extrabold text-white text-[15px] flex items-center gap-1.5 drop-shadow-md pb-0.5">
                 <GraduationCap size={16} className="shrink-0 opacity-90" fill="currentColor" strokeWidth={1} /> {classManager.teacherName || "Nguyễn Lương"}
               </div>
               <div className="text-[10.5px] font-bold text-white/90 uppercase mb-2 -tracking-wider text-center drop-shadow-sm">
                 {classManager.schoolName || "SỞ GIÁO DỤC & ĐÀO TẠO ĐIỆN BIÊN"}
               </div>

               <div className="w-full rounded-xl py-2 px-1 flex flex-col items-center justify-center border-t shadow-inner relative text-yellow-300" style={{ backgroundColor: 'rgba(0, 0, 0, 0.25)', borderColor: 'rgba(0,0,0,0.15)' }}>
                  <Phone size={14} fill="currentColor" stroke="none" className="absolute left-2.5 top-1/2 -translate-y-1/2 opacity-90" />
                  <div className="text-[10px] font-extrabold tracking-wide uppercase drop-shadow-sm ml-4">
                     HOTLINE: 091.696.3688
                  </div>
                  <div className="text-[12px] font-black tracking-wide drop-shadow-sm ml-4 mt-0.5 text-white">
                     086.893.1368
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* NÚT CÀI ĐẶT MỞ RỘNG (Được đưa xuống dưới THÔNG TIN TÁC GIẢ) */}
        <div className="w-[85%] mx-auto mt-6 mb-2">
          <button
            onClick={() => setActiveNav(8)}
            className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-full font-black text-[13px] uppercase tracking-wider transition-all duration-300 bg-white hover:-translate-y-0.5 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border-2 hover:shadow-[0_6px_16px_rgba(0,0,0,0.08)]"
            style={{ 
              color: '#374151',
              borderColor: currentThemeConfig.primary + '40', // light border
              borderWidth: '1.5px'
            }}
          >
            <Sliders size={18} strokeWidth={2.5} style={{ color: currentThemeConfig.primary }} />
            CÀI ĐẶT MỞ RỘNG
          </button>
        </div>

        {/* PORTAL TARGET CHO THANH ĐIỀU HƯỚNG DỌC CỦA TỪNG VIEW */}
        <div id="sidebar-portal-target" className="flex-1 overflow-hidden relative flex flex-col mt-2">
           {/* NavigationSidebar will be teleported here by Workspace/StudentListView */}
        </div>
      </div>

      {/* ---------------------- */}
      {/* CỘT PHẢI (RIGHT STACK) */}
      {/* ---------------------- */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative bg-slate-50">
        
        {/* HERO BANNER & BRANDING */}
        <div className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0 z-20">
          <div className="h-full flex flex-row items-center justify-start space-x-3 transition hover:opacity-80 flex-shrink-0 relative">
            {classManager.isIdentityLocked && (
              <div className="absolute top-1 -right-4 text-gray-400 opacity-50">
                <Lock size={12} />
              </div>
            )}
            <div className="flex items-center space-x-3 w-full">
              <div
                className="p-2.5 rounded-full text-white shadow-sm flex-shrink-0"
                style={{ backgroundColor: currentThemeConfig.primary }}
              >
                <GraduationCap size={24} className="text-white" />
              </div>
              <div className="flex flex-col flex-1 pr-2">
                <h1
                  className="text-base sm:text-lg font-black uppercase tracking-tight whitespace-nowrap"
                  style={{ color: currentThemeConfig.primary }}
                >
                  TRỢ LÍ CHẤM BÀI MÔN TIẾNG VIỆT
                </h1>
                <span
                  className="text-[9px] font-bold uppercase tracking-widest opacity-80 mt-1"
                  style={{ color: currentThemeConfig.primary }}
                >
                  ✨ ĐỒNG HÀNH CÙNG GIÁO VIÊN ✨
                </span>
              </div>
            </div>
          </div>

          {/* THEME SELECTOR */}
          <div className="flex justify-end items-center pr-2">
            <div className="flex space-x-1.5 border-l pl-4 border-black/10 py-1">
              {Object.entries(THEMES).map(([key, t]) => (
                <div
                  key={key}
                  onClick={() => classManager.setCurrentTheme(key)}
                  className={`w-6 h-6 rounded-full cursor-pointer transition hover:scale-110 flex items-center justify-center ${classManager.currentTheme === key ? "scale-110 shadow-md ring-2 ring-offset-1" : "shadow-sm opacity-80"}`}
                  style={{ background: t.primary, ringColor: t.primary }}
                  title={t.name}
                >
                  {classManager.currentTheme === key && (
                    <div className="text-white opacity-90">
                      <Check size={12} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* TOP NAVIGATION (HORIZONTAL) */}
        <TopNavigation
          activeNav={activeNav}
          setActiveNav={setActiveNav}
          themeConfig={currentThemeConfig}
        />

        {/* NỘI DUNG CHÍNH CỦA TỪNG MỤC */}
        <div className="flex-1 flex overflow-hidden relative">
          {activeNav === 2 ? (
            <StudentListView
              studentList={classManager.studentList}
              rawStudentList={classManager.rawStudentList}
              setRawStudentList={classManager.setRawStudentList}
              savedEvaluations={classManager.savedEvaluations}
              selectedStudentIndex={evaluation.selectedStudentIndex}
              selectStudent={onSelectStudent}
              handleUpdateStudentList={classManager.handleUpdateStudentList}
              handleResetData={onResetFullData}
              themeConfig={currentThemeConfig}
              stats={classManager.stats}
              isIdentityLocked={classManager.isIdentityLocked}
              activeNav={activeNav}
              setActiveNav={setActiveNav}
            />
          ) : activeNav === 8 ? (
            <AdvancedSettingsView
              themeConfig={currentThemeConfig}
              isIdentityLocked={classManager.isIdentityLocked}
              setIsIdentityLocked={classManager.setIsIdentityLocked}
              adminPin={classManager.adminPin}
              setAdminPin={classManager.setAdminPin}
              usageLimit={classManager.usageLimit}
              setUsageLimit={classManager.setUsageLimit}
              usageCount={classManager.usageCount}
              setUsageCount={classManager.setUsageCount}
              schoolName={classManager.schoolName}
              setSchoolName={classManager.setSchoolName}
              studentClass={classManager.studentClass}
              setStudentClass={classManager.setStudentClass}
              teacherName={classManager.teacherName}
              setTeacherName={classManager.setTeacherName}
              schoolLogo={classManager.schoolLogo}
              handleLogoUpload={classManager.handleLogoUpload}
              schoolYear={classManager.schoolYear}
              setSchoolYear={classManager.setSchoolYear}
              provinceName={classManager.provinceName}
              setProvinceName={classManager.setProvinceName}
              activeNav={activeNav}
              setActiveNav={setActiveNav}
            />
          ) : (
            <Workspace
              activeNav={activeNav}
              setActiveNav={setActiveNav}
              focusMode={focusMode}
              setFocusMode={setFocusMode}
              assignmentGenre={classManager.assignmentGenre}
              setAssignmentGenre={classManager.setAssignmentGenre}
              assignmentTopic={classManager.assignmentTopic}
              setAssignmentTopic={classManager.setAssignmentTopic}
              assignmentRubric={classManager.assignmentRubric}
              setAssignmentRubric={classManager.setAssignmentRubric}
              assessmentType={classManager.assessmentType}
              setAssessmentType={classManager.setAssessmentType}
              assessmentPeriod={classManager.assessmentPeriod}
              setAssessmentPeriod={classManager.setAssessmentPeriod}
              maxScore={classManager.maxScore}
              setMaxScore={classManager.setMaxScore}
              writingMode={classManager.writingMode}
              setWritingMode={classManager.setWritingMode}
              gradeLevel={classManager.gradeLevel}
              setGradeLevel={classManager.setGradeLevel}
              validationErrors={evaluation.validationErrors}
              setValidationErrors={evaluation.setValidationErrors}
              studentName={
                evaluation.selectedStudentIndex >= 0
                  ? classManager.studentList[evaluation.selectedStudentIndex]
                  : ""
              }
              studentClass={classManager.studentClass}
              hasStudentSelected={evaluation.selectedStudentIndex >= 0}
              essayContent={evaluation.essayContent}
              setEssayContent={evaluation.setEssayContent}
              handleFileUpload={evaluation.handleFileUpload}
              attachedFile={evaluation.attachedFile}
              removeAttachedFile={evaluation.removeAttachedFile}
              selectedImages={evaluation.selectedImages}
              setSelectedImages={evaluation.setSelectedImages}
              handleOCR={evaluation.handleOCR}
              handleGrade={evaluation.handleGrade}
              loading={evaluation.loading}
              error={evaluation.error}
              themeConfig={currentThemeConfig}
              handleRubricFileUpload={evaluation.handleRubricFileUpload}
              isRubricScanning={evaluation.isRubricScanning}
              handleMatrixFileUpload={evaluation.handleMatrixFileUpload}
              isMatrixScanning={evaluation.isMatrixScanning}
              // Result & Print Props
              currentResult={evaluation.result}
              showResultModal={evaluation.showResultModal}
              setShowResultModal={evaluation.setShowResultModal}
              savedEvaluations={classManager.savedEvaluations}
              onPrintIndividual={onPrintCurrent}
              onPrintReport={onPrintClassReport}
              onExportData={classManager.handleExportData}
              // Result Editing Props
              onSaveAndLock={evaluation.handleSaveRecord}
              isLocked={evaluation.isResultLocked}
              setIsLocked={evaluation.setIsResultLocked}
              updateFeedback={evaluation.updateFeedback}
              updateEvaluationRow={evaluation.updateEvaluationRow}
              updateScores={evaluation.updateScores}
              // Metadata for printing/preview
              schoolName={classManager.schoolName}
              schoolYear={classManager.schoolYear}
              teacherName={classManager.teacherName}
              schoolLogo={classManager.schoolLogo}
              currentThemeKey={classManager.currentTheme}
              authorInfo={{
                name: classManager.teacherName,
                org: classManager.schoolName,
                hotline: "091 696 3688",
              }}
            />
          )}
        </div>
      </div>

      {/* Show Welcome Modal if needed */}
      {showWelcome && (
        <WelcomeModal
          onClose={() => setShowWelcome(false)}
          themeConfig={currentThemeConfig}
        />
      )}
    </div>
  );
};

export default App;
