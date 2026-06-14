
import React, { useState, useEffect, useMemo } from 'react';
import { DEFAULT_CONFIG, THEMES, DEFAULT_RUBRIC_TEXT } from '../constants';
import { SavedRecord, ThemeConfig } from '../types';

export const useClassManager = () => {
  // --- School & Class Info ---
  const [studentList, setStudentList] = useState<string[]>([]);
  const [rawStudentList, setRawStudentList] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [teacherName, setTeacherName] = useState(DEFAULT_CONFIG.teacherName);
  const [schoolName, setSchoolName] = useState(DEFAULT_CONFIG.schoolName);
  const [schoolYear, setSchoolYear] = useState(DEFAULT_CONFIG.schoolYear);
  const [competitionName, setCompetitionName] = useState(DEFAULT_CONFIG.competitionName);
  const [provinceName, setProvinceName] = useState(DEFAULT_CONFIG.provinceName);
  const [schoolLogo, setSchoolLogo] = useState<string | null>(null);
  
  // --- Security / Admin State (NEW) ---
  const [isIdentityLocked, setIsIdentityLocked] = useState(false);
  const [adminPin, setAdminPin] = useState('Dbp368'); // Default PIN
  
  // --- Usage Limit State (NEW) ---
  const [usageLimit, setUsageLimit] = useState<number>(5); // Default free trials
  const [usageCount, setUsageCount] = useState<number>(0);
  
  // --- Assignment Config ---
  const [assignmentTopic, setAssignmentTopic] = useState('');
  const [assignmentGenre, setAssignmentGenre] = useState('');
  const [assignmentRubric, setAssignmentRubric] = useState('');
  const [assessmentType, setAssessmentType] = useState<'regular' | 'periodic'>('regular');
  const [assessmentPeriod, setAssessmentPeriod] = useState<string>('Giữa kì I');
  const [maxScore, setMaxScore] = useState<number>(5);
  const [writingMode, setWritingMode] = useState<'essay' | 'paragraph'>('essay');
  const [gradeLevel, setGradeLevel] = useState<'Lớp 4' | 'Lớp 5'>('Lớp 4');

  // --- Data & State ---
  const [savedEvaluations, setSavedEvaluations] = useState<SavedRecord[]>([]);
  const [currentTheme, setCurrentTheme] = useState(DEFAULT_CONFIG.theme);
  const [showClassSettings, setShowClassSettings] = useState(true);

  // --- Initialization & Persistence ---
  useEffect(() => {
    try {
      const savedRecords = localStorage.getItem('vn_edumaster_records');
      if (savedRecords) setSavedEvaluations(JSON.parse(savedRecords));
      
      const savedClass = localStorage.getItem('vn_edumaster_class_info');
      const savedTheme = localStorage.getItem('vn_edumaster_theme');
      const savedLock = localStorage.getItem('vn_edumaster_lock_config');
      const savedUsage = localStorage.getItem('vn_edumaster_usage_config'); // Load Usage

      if (savedTheme && THEMES[savedTheme]) setCurrentTheme(savedTheme);
      
      if (savedLock) {
          const parsedLock = JSON.parse(savedLock);
          setIsIdentityLocked(parsedLock.isLocked || false);
          setAdminPin(parsedLock.pin || 'Dbp368');
      }

      if (savedUsage) {
          const parsedUsage = JSON.parse(savedUsage);
          setUsageLimit(parsedUsage.limit !== undefined ? parsedUsage.limit : 5);
          setUsageCount(parsedUsage.count !== undefined ? parsedUsage.count : 0);
      }
      
      if (savedClass) {
        const parsed = JSON.parse(savedClass);
        setStudentClass(parsed.className || '');
        setStudentList(parsed.students || []);
        setRawStudentList(parsed.rawDraft || (parsed.students || []).join('\n'));
        setAssignmentTopic(parsed.topic || '');
        setAssignmentRubric(parsed.rubric || '');
        setAssignmentGenre(parsed.genre || '');
        setAssessmentType(parsed.assessmentType || 'regular');
        setAssessmentPeriod(parsed.assessmentPeriod || 'Giữa kì I');
        setMaxScore(parsed.maxScore || 5);
        setWritingMode(parsed.writingMode || 'essay');
        setGradeLevel(parsed.gradeLevel || 'Lớp 4');
        setSchoolName(parsed.schoolName || DEFAULT_CONFIG.schoolName);
        setSchoolLogo(parsed.schoolLogo || null);
        if (parsed.students && parsed.students.length > 0) setShowClassSettings(false);
      }
    } catch (e) { console.error("Load error", e); }
  }, []);

  useEffect(() => {
    localStorage.setItem('vn_edumaster_records', JSON.stringify(savedEvaluations));
  }, [savedEvaluations]);

  useEffect(() => {
    localStorage.setItem('vn_edumaster_class_info', JSON.stringify({
      className: studentClass, students: studentList, rawDraft: rawStudentList,
      topic: assignmentTopic, rubric: assignmentRubric, genre: assignmentGenre, 
      assessmentType, assessmentPeriod, maxScore, writingMode, gradeLevel,
      schoolName, schoolLogo, schoolYear, competitionName, provinceName
    }));
  }, [studentClass, studentList, rawStudentList, assignmentTopic, assignmentRubric, assignmentGenre, assessmentType, assessmentPeriod, maxScore, writingMode, gradeLevel, schoolName, schoolLogo, schoolYear, competitionName, provinceName]);

  useEffect(() => { localStorage.setItem('vn_edumaster_theme', currentTheme); }, [currentTheme]);

  // Persist Lock Config
  useEffect(() => {
    localStorage.setItem('vn_edumaster_lock_config', JSON.stringify({ isLocked: isIdentityLocked, pin: adminPin }));
  }, [isIdentityLocked, adminPin]);

  // Persist Usage Config
  useEffect(() => {
    localStorage.setItem('vn_edumaster_usage_config', JSON.stringify({ limit: usageLimit, count: usageCount }));
  }, [usageLimit, usageCount]);

  // --- Logic Handlers ---
  const handleUpdateStudentList = () => {
    const list = rawStudentList.split('\n').map(s => s.trim()).filter(s => s !== '');
    setStudentList(list);
    setShowClassSettings(false);
  };

  const incrementUsage = () => {
      setUsageCount(prev => prev + 1);
  };

  const handleResetData = (onResetComplete: () => void) => {
    const confirmed = window.confirm('🧹 LÀM SẠCH DANH SÁCH?\n\nBạn có chắc chắn muốn xóa danh sách học sinh hiện tại (thường dùng khi dán nhầm)?\n\n- Danh sách học sinh sẽ bị xóa.\n- Các bài đã chấm sẽ bị xóa.\n- Cấu hình Tên trường/Giáo viên/Logo sẽ được GIỮ NGUYÊN.');
    if (confirmed) {
        setStudentList([]);
        setRawStudentList('');
        setSavedEvaluations([]);
        setShowClassSettings(true);
        setAssignmentTopic('');
        setAssignmentRubric('');
        setAssignmentGenre('');
        
        localStorage.removeItem('vn_edumaster_records');
        localStorage.setItem('vn_edumaster_class_info', JSON.stringify({
          className: studentClass, students: [], rawDraft: '',
          topic: '', rubric: '', genre: '', 
          assessmentType, assessmentPeriod, maxScore, writingMode, gradeLevel,
          schoolName, schoolLogo, schoolYear, competitionName, provinceName
        }));
        
        onResetComplete();
    }
  };

  const handleExportData = (exportPeriod?: string) => {
    let filteredEvaluations = savedEvaluations;
    if (exportPeriod && exportPeriod !== 'all') {
        filteredEvaluations = savedEvaluations.filter(e => {
            if (exportPeriod === 'Thường xuyên') return e.assessmentType === 'regular';
            // Also matching legacy data that might be 'Giữa kì I' instead of 'Giữa kì 1'
            if (exportPeriod === 'Giữa kì 1') return e.assessmentPeriod === 'Giữa kì 1' || e.assessmentPeriod === 'Giữa kì I';
            if (exportPeriod === 'Học kì 1') return e.assessmentPeriod === 'Học kì 1' || e.assessmentPeriod === 'Cuối kì I' || e.assessmentPeriod === 'Cuối kì 1';
            if (exportPeriod === 'Giữa kì 2') return e.assessmentPeriod === 'Giữa kì 2' || e.assessmentPeriod === 'Giữa kì II';
            if (exportPeriod === 'Học kì 2') return e.assessmentPeriod === 'Học kì 2' || e.assessmentPeriod === 'Cuối kì 2' || e.assessmentPeriod === 'Cuối kì II';
            return e.assessmentPeriod === exportPeriod;
        });
    }

    const data = { 
        version: 'v16.56', 
        timestamp: new Date().toISOString(), 
        classInfo: { 
            className: studentClass, students: studentList, rawDraft: rawStudentList, 
            topic: assignmentTopic, rubric: assignmentRubric, genre: assignmentGenre, 
            assessmentType, assessmentPeriod: exportPeriod || assessmentPeriod, maxScore, writingMode, gradeLevel,
            schoolLogo, schoolName, schoolYear, competitionName, provinceName 
        }, 
        evaluations: filteredEvaluations 
    };

    let periodSlug = "TatCa";
    if (exportPeriod && exportPeriod !== 'all') {
        periodSlug = exportPeriod.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").replace(/[^a-zA-Z0-9]/g, "");
    } else if (assessmentPeriod) {
        periodSlug = assessmentPeriod.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").replace(/[^a-zA-Z0-9]/g, "") + "_TatCa";
    }

    const classSlug = studentClass ? studentClass.trim().replace(/\s+/g, '') : 'Data';
    const fileName = `VNEduMaster_${classSlug}_${periodSlug}.json`;

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = fileName;
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  };

  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data.classInfo) { 
            setStudentClass(data.classInfo.className || ''); 
            setStudentList(data.classInfo.students || []); 
            setRawStudentList(data.classInfo.rawDraft || (data.classInfo.students || []).join('\n')); 
            setAssignmentTopic(data.classInfo.topic || ''); 
            setAssignmentRubric(data.classInfo.rubric || ''); 
            setAssignmentGenre(data.classInfo.genre || '');
            setAssessmentType(data.classInfo.assessmentType || 'regular');
            setAssessmentPeriod(data.classInfo.assessmentPeriod || 'Giữa kì I');
            setMaxScore(data.classInfo.maxScore || 5);
            setWritingMode(data.classInfo.writingMode || 'essay');
            setGradeLevel(data.classInfo.gradeLevel || 'Lớp 4');
            if(data.classInfo.schoolName) setSchoolName(data.classInfo.schoolName);
        }
        if (data.evaluations) setSavedEvaluations(data.evaluations);
        setShowClassSettings(false);
      } catch (err) { alert("File lỗi!"); }
    };
    reader.readAsText(file);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) { const reader = new FileReader(); reader.onloadend = () => setSchoolLogo(reader.result as string); reader.readAsDataURL(file); }
  };

  const addOrUpdateEvaluation = (newRecord: SavedRecord) => {
    setSavedEvaluations(prev => {
        const idx = prev.findIndex(rec => rec.studentName.toLowerCase().trim() === newRecord.studentName.toLowerCase());
        if (idx >= 0) { const updated = [...prev]; updated[idx] = newRecord; return updated; }
        return [newRecord, ...prev];
    });
  };

  // --- Statistics ---
  const stats = useMemo(() => {
    const total = studentList.length;
    const graded = savedEvaluations.length;
    let good = 0, avg = 0, bad = 0;
    savedEvaluations.forEach(r => { const l = r.result?.teacher_feedback?.level; if(l === 'Hoàn thành tốt') good++; else if(l === 'Hoàn thành') avg++; else bad++; });
    const degGood = total > 0 ? (good / total) * 360 : 0;
    const degAvg = total > 0 ? (avg / total) * 360 : 0;
    return { total, graded, good, avg, bad, degGood: `${degGood}deg`, degAvg: `${degGood + degAvg}deg` };
  }, [studentList, savedEvaluations]);

  return {
    studentList, setStudentList,
    rawStudentList, setRawStudentList,
    studentClass, setStudentClass,
    teacherName, setTeacherName,
    schoolName, setSchoolName,
    schoolYear, setSchoolYear,
    competitionName, setCompetitionName,
    provinceName, setProvinceName,
    schoolLogo, setSchoolLogo,
    savedEvaluations, setSavedEvaluations,
    currentTheme, setCurrentTheme,
    showClassSettings, setShowClassSettings,
    assignmentTopic, setAssignmentTopic,
    assignmentGenre, setAssignmentGenre,
    assignmentRubric, setAssignmentRubric,
    assessmentType, setAssessmentType,
    assessmentPeriod, setAssessmentPeriod,
    maxScore, setMaxScore,
    writingMode, setWritingMode, 
    gradeLevel, setGradeLevel,
    isIdentityLocked, setIsIdentityLocked,
    adminPin, setAdminPin,
    usageLimit, setUsageLimit, // Export new state
    usageCount, setUsageCount, // Export new state
    incrementUsage, // Export logic
    handleUpdateStudentList,
    handleResetData,
    handleExportData,
    handleImportData,
    handleLogoUpload,
    addOrUpdateEvaluation,
    stats
  };
};
