'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FileText, Upload, Save, CheckCircle, AlertTriangle } from 'lucide-react';
import { useUniformAI } from '@/hooks/use-uniform-ai';

export default function DataInputPage() {
  const { schools, loadSchools, addSchool, addEnrollment, loadDashboardStats } = useUniformAI();
  
  // Form states
  const [schoolForm, setSchoolForm] = useState({
    school_id: '',
    school_name: '',
    academic_year: '2024-25'
  });
  
  const [enrollmentForm, setEnrollmentForm] = useState({
    school_id: '',
    class_grade: '',
    enrolled_students: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);

  React.useEffect(() => {
    loadSchools();
  }, []);

  const handleAddSchool = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!schoolForm.school_id || !schoolForm.school_name) {
      setMessage({type: 'error', text: 'Please fill in all required fields'});
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await addSchool(schoolForm);
      if (response.success) {
        setMessage({type: 'success', text: `School ${schoolForm.school_name} added successfully!`});
        setSchoolForm({school_id: '', school_name: '', academic_year: '2024-25'});
        // Refresh dashboard stats to reflect the new school
        loadDashboardStats();
      } else {
        setMessage({type: 'error', text: response.error || 'Failed to add school'});
      }
    } catch (error) {
      setMessage({type: 'error', text: 'Failed to add school. Please try again.'});
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddEnrollment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollmentForm.school_id || !enrollmentForm.class_grade || !enrollmentForm.enrolled_students) {
      setMessage({type: 'error', text: 'Please fill in all required fields'});
      return;
    }

    setIsSubmitting(true);
    try {
      const enrollmentData = {
        ...enrollmentForm,
        enrolled_students: parseInt(enrollmentForm.enrolled_students)
      };
      const response = await addEnrollment(enrollmentData);
      if (response.success) {
        setMessage({type: 'success', text: `Enrollment data added successfully!`});
        setEnrollmentForm({school_id: '', class_grade: '', enrolled_students: ''});
        // Refresh dashboard stats to reflect the new enrollment
        loadDashboardStats();
      } else {
        setMessage({type: 'error', text: response.error || 'Failed to add enrollment data'});
      }
    } catch (error) {
      setMessage({type: 'error', text: 'Failed to add enrollment data. Please try again.'});
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileUpload = () => {
    // Create file input element
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv,.xlsx,.xls';
    input.multiple = true;
    
    input.onchange = (e) => {
      const files = (e.target as HTMLInputElement).files;
      if (files && files.length > 0) {
        setMessage({type: 'success', text: `${files.length} file(s) selected. Upload functionality coming soon!`});
      }
    };
    
    input.click();
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <FileText className="h-8 w-8 text-blue-600" />
            Data Input & Management
          </h1>
          <p className="text-muted-foreground mt-1">Add new schools, orders, and enrollment data to the system.</p>
        </div>
      </div>

      {/* Message Display */}
      {message && (
        <Card className={`border-2 ${message.type === 'success' ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              {message.type === 'success' ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-red-600" />
              )}
              <span className={`text-sm ${message.type === 'success' ? 'text-green-700' : 'text-red-700'}`}>
                {message.text}
              </span>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setMessage(null)}
                className="ml-auto"
              >
                Dismiss
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Add New School */}
        <Card>
          <CardHeader>
            <CardTitle>Add New School</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddSchool} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="school_id">School ID *</Label>
                <Input 
                  id="school_id" 
                  placeholder="e.g., SCH006" 
                  value={schoolForm.school_id}
                  onChange={(e) => setSchoolForm({...schoolForm, school_id: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="school_name">School Name *</Label>
                <Input 
                  id="school_name" 
                  placeholder="e.g., Delhi Public School" 
                  value={schoolForm.school_name}
                  onChange={(e) => setSchoolForm({...schoolForm, school_name: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="academic_year">Academic Year</Label>
                <Select 
                  value={schoolForm.academic_year}
                  onValueChange={(value) => setSchoolForm({...schoolForm, academic_year: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select academic year" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2024-25">2024-25</SelectItem>
                    <SelectItem value="2025-26">2025-26</SelectItem>
                    <SelectItem value="2026-27">2026-27</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                <Save className="mr-2 h-4 w-4" />
                {isSubmitting ? 'Adding School...' : 'Add School'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Add Enrollment Data */}
        <Card>
          <CardHeader>
            <CardTitle>Add Enrollment Data</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddEnrollment} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="enrollment_school">School *</Label>
                <Select 
                  value={enrollmentForm.school_id}
                  onValueChange={(value) => setEnrollmentForm({...enrollmentForm, school_id: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select school" />
                  </SelectTrigger>
                  <SelectContent>
                    {schools.map((school) => (
                      <SelectItem key={school.school_id} value={school.school_id}>
                        {school.school_name || school.school_id}
                      </SelectItem>
                    ))}
                    {/* Fallback options */}
                    {schools.length === 0 && (
                      <>
                        <SelectItem value="SCH001">Green Valley Public School</SelectItem>
                        <SelectItem value="SCH002">Sunrise Matriculation School</SelectItem>
                        <SelectItem value="SCH003">St. Mary's Higher Secondary</SelectItem>
                      </>
                    )}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="class_grade">Class/Grade *</Label>
                <Select 
                  value={enrollmentForm.class_grade}
                  onValueChange={(value) => setEnrollmentForm({...enrollmentForm, class_grade: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select grade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Grade 1">Grade 1</SelectItem>
                    <SelectItem value="Grade 2">Grade 2</SelectItem>
                    <SelectItem value="Grade 3">Grade 3</SelectItem>
                    <SelectItem value="Grade 4">Grade 4</SelectItem>
                    <SelectItem value="Grade 5">Grade 5</SelectItem>
                    <SelectItem value="Grade 6">Grade 6</SelectItem>
                    <SelectItem value="Grade 7">Grade 7</SelectItem>
                    <SelectItem value="Grade 8">Grade 8</SelectItem>
                    <SelectItem value="Grade 9">Grade 9</SelectItem>
                    <SelectItem value="Grade 10">Grade 10</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="enrolled_students">Number of Students *</Label>
                <Input 
                  id="enrolled_students" 
                  type="number" 
                  placeholder="e.g., 45" 
                  value={enrollmentForm.enrolled_students}
                  onChange={(e) => setEnrollmentForm({...enrollmentForm, enrolled_students: e.target.value})}
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                <Save className="mr-2 h-4 w-4" />
                {isSubmitting ? 'Adding Enrollment...' : 'Add Enrollment'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Bulk Data Upload */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Bulk Data Upload</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Upload CSV Files</h3>
              <p className="text-gray-600 mb-4">
                Upload enrollment data, order history, or production data in CSV format
              </p>
              <Button variant="outline" onClick={handleFileUpload}>
                <Upload className="mr-2 h-4 w-4" />
                Choose Files
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Additions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Data Additions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div>
                <p className="font-medium">Green Valley Public School - Grade 5</p>
                <p className="text-sm text-gray-600">45 students added • 2 hours ago</p>
              </div>
              <span className="text-green-600 text-sm">✓ Added</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div>
                <p className="font-medium">Sunrise Matriculation School - Grade 3</p>
                <p className="text-sm text-gray-600">38 students added • 5 hours ago</p>
              </div>
              <span className="text-green-600 text-sm">✓ Added</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div>
                <p className="font-medium">St. Mary's Higher Secondary - Order #ORD123</p>
                <p className="text-sm text-gray-600">150 uniforms ordered • 1 day ago</p>
              </div>
              <span className="text-green-600 text-sm">✓ Added</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}