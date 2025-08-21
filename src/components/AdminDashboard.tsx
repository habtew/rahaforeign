import React, { useState } from 'react';
import { Upload, Trash2, Edit3, Save, X, Plus, Image as ImageIcon, LogOut, Users, Mail, MessageCircle } from 'lucide-react';
import { useAdmin } from '../contexts/AdminContext';

const AdminDashboard: React.FC = () => {
  const { admin, images, loading, logout, uploadImage, deleteImage, updateImageCaption, teamMembers, uploadTeamImage, addTeamMember, updateTeamMember, deleteTeamMember } = useAdmin();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editCaption, setEditCaption] = useState('');
  const [editAlt, setEditAlt] = useState('');
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [uploadData, setUploadData] = useState({
    file: null as File | null,
    caption: '',
    alt: ''
  });
  const [activeTab, setActiveTab] = useState('images');
  const [teamError, setTeamError] = useState('');
  const [showTeamForm, setShowTeamForm] = useState(false);
  const [isTeamUploading, setIsTeamUploading] = useState(false);
  const [editingTeamId, setEditingTeamId] = useState<string | null>(null);
  const [teamFormData, setTeamFormData] = useState({
    name: '',
    role: '',
    email: '',
    whatsapp: '',
    bio: '',
    image: null as File | null
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setUploadError('Please select an image file');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setUploadError('File size must be less than 5MB');
        return;
      }
      
      setUploadError('');
      setUploadData({ ...uploadData, file });
    }
  };

  const handleUpload = async () => {
    if (!uploadData.file) return;
    
    setIsUploading(true);
    setUploadError('');
    
    try {
      const result = await uploadImage(uploadData.file, uploadData.caption, uploadData.alt);
      if (result.success) {
        setUploadData({ file: null, caption: '', alt: '' });
        setShowUploadForm(false);
      } else {
        setUploadError(result.error || 'Upload failed');
      }
    } catch (error) {
      setUploadError('Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this image?')) {
      const result = await deleteImage(id);
      if (!result.success) {
        setDeleteError(result.error || 'Delete failed');
        setTimeout(() => setDeleteError(''), 3000);
      }
    }
  };

  const handleEdit = (image: any) => {
    setEditingId(image.id);
    setEditCaption(image.caption);
    setEditAlt(image.alt);
  };

  const handleSaveEdit = async () => {
    if (editingId) {
      const result = await updateImageCaption(editingId, editCaption, editAlt);
      if (result.success) {
        setEditingId(null);
      }
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditCaption('');
    setEditAlt('');
  };

  // Team member functions
  const handleTeamFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setTeamError('Please select an image file');
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        setTeamError('File size must be less than 5MB');
        return;
      }
      
      setTeamError('');
      setTeamFormData({ ...teamFormData, image: file });
    }
  };

  const handleTeamSubmit = async () => {
    if (!teamFormData.name || !teamFormData.role || !teamFormData.email || !teamFormData.whatsapp) {
      setTeamError('Please fill in all required fields');
      return;
    }

    if (!editingTeamId && !teamFormData.image) {
      setTeamError('Please select an image');
      return;
    }

    setIsTeamUploading(true);
    setTeamError('');

    try {
      let imageUrl = '';
      
      // Upload image if provided
      if (teamFormData.image) {
        const uploadResult = await uploadTeamImage(teamFormData.image);
        if (!uploadResult.success) {
          setTeamError(uploadResult.error || 'Image upload failed');
          return;
        }
        imageUrl = uploadResult.url || '';
      }

      const memberData = {
        name: teamFormData.name,
        role: teamFormData.role,
        email: teamFormData.email,
        whatsapp: teamFormData.whatsapp,
        bio: teamFormData.bio,
        ...(imageUrl && { image_url: imageUrl })
      };

      let result;
      if (editingTeamId) {
        result = await updateTeamMember(editingTeamId, memberData);
      } else {
        result = await addTeamMember({ ...memberData, image_url: imageUrl });
      }

      if (result.success) {
        setTeamFormData({ name: '', role: '', email: '', whatsapp: '', bio: '', image: null });
        setShowTeamForm(false);
        setEditingTeamId(null);
      } else {
        setTeamError(result.error || 'Operation failed');
      }
    } catch (error) {
      setTeamError('Operation failed. Please try again.');
    } finally {
      setIsTeamUploading(false);
    }
  };

  const handleEditTeamMember = (member: any) => {
    setEditingTeamId(member.id);
    setTeamFormData({
      name: member.name,
      role: member.role,
      email: member.email,
      whatsapp: member.whatsapp,
      bio: member.bio || '',
      image: null
    });
    setShowTeamForm(true);
  };

  const handleDeleteTeamMember = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this team member?')) {
      const result = await deleteTeamMember(id);
      if (!result.success) {
        setTeamError(result.error || 'Delete failed');
        setTimeout(() => setTeamError(''), 3000);
      }
    }
  };

  const resetTeamForm = () => {
    setTeamFormData({ name: '', role: '', email: '', whatsapp: '', bio: '', image: null });
    setShowTeamForm(false);
    setEditingTeamId(null);
    setTeamError('');
  };
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Admin Dashboard</h1>
              <p className="text-gray-600 dark:text-gray-300">Welcome back, {admin?.email}</p>
            </div>
            <div className="flex items-center space-x-4">
              {activeTab === 'images' && (
                <button
                  onClick={() => setShowUploadForm(true)}
                  className="bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-2 rounded-lg hover:from-green-700 hover:to-green-800 transition-colors flex items-center"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Image
                </button>
              )}
              {activeTab === 'team' && (
                <button
                  onClick={() => setShowTeamForm(true)}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-colors flex items-center"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Team Member
                </button>
              )}
              <button
                onClick={logout}
                className="border border-gray-300 dark:border-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mb-8">
          <div className="flex space-x-4">
            <button
              onClick={() => setActiveTab('images')}
              className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'images'
                  ? 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <ImageIcon className="w-4 h-4 mr-2" />
              Slideshow Images
            </button>
            <button
              onClick={() => setActiveTab('team')}
              className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'team'
                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <Users className="w-4 h-4 mr-2" />
              Team Members
            </button>
          </div>
        </div>
        
        {/* Error Messages */}
        {deleteError && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {deleteError}
          </div>
        )}

        {teamError && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {teamError}
          </div>
        )}
        
        {/* Upload Form Modal */}
        {showUploadForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full p-6">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Upload New Image</h3>
              
              {uploadError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg mb-4 text-sm">
                  {uploadError}
                </div>
              )}
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Select Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700"
                  />
                  <p className="text-xs text-gray-500 mt-1">Max file size: 5MB. Supported formats: JPG, PNG, GIF, WebP</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Caption
                  </label>
                  <input
                    type="text"
                    value={uploadData.caption}
                    onChange={(e) => setUploadData({ ...uploadData, caption: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter image caption"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Alt Text
                  </label>
                  <input
                    type="text"
                    value={uploadData.alt}
                    onChange={(e) => setUploadData({ ...uploadData, alt: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter alt text for accessibility"
                  />
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowUploadForm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpload}
                  disabled={!uploadData.file || isUploading}
                  className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-2 rounded-lg hover:from-green-700 hover:to-green-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isUploading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Upload className="w-4 h-4 mr-2" />
                      Upload
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Team Member Form Modal */}
        {showTeamForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                {editingTeamId ? 'Edit Team Member' : 'Add New Team Member'}
              </h3>
              
              {teamError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg mb-4 text-sm">
                  {teamError}
                </div>
              )}
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    value={teamFormData.name}
                    onChange={(e) => setTeamFormData({ ...teamFormData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter full name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Role *
                  </label>
                  <input
                    type="text"
                    value={teamFormData.role}
                    onChange={(e) => setTeamFormData({ ...teamFormData, role: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="e.g., Manager, Owner"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={teamFormData.email}
                    onChange={(e) => setTeamFormData({ ...teamFormData, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="email@example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    WhatsApp *
                  </label>
                  <input
                    type="text"
                    value={teamFormData.whatsapp}
                    onChange={(e) => setTeamFormData({ ...teamFormData, whatsapp: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="+251XXXXXXXXX"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Bio
                  </label>
                  <textarea
                    value={teamFormData.bio}
                    onChange={(e) => setTeamFormData({ ...teamFormData, bio: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Brief description about the team member"
                    rows={3}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Profile Image {!editingTeamId && '*'}
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleTeamFileSelect}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700"
                  />
                  <p className="text-xs text-gray-500 mt-1">Max file size: 5MB. Supported formats: JPG, PNG, GIF, WebP</p>
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={resetTeamForm}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleTeamSubmit}
                  disabled={isTeamUploading}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isTeamUploading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      {editingTeamId ? 'Update' : 'Add'} Team Member
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Content based on active tab */}
        {activeTab === 'images' && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-6">Slideshow Images ({images.length})</h2>
            
            {images.length === 0 ? (
              <div className="text-center py-12">
                <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">No images uploaded yet. Click "Add Image" to get started.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {images.map((image) => (
                  <div key={image.id} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Found';
                      }}
                    />
                    <div className="p-4">
                      {editingId === image.id ? (
                        <div className="space-y-3">
                          <input
                            type="text"
                            value={editCaption}
                            onChange={(e) => setEditCaption(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                            placeholder="Caption"
                          />
                          <input
                            type="text"
                            value={editAlt}
                            onChange={(e) => setEditAlt(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                            placeholder="Alt text"
                          />
                          <div className="flex gap-2">
                            <button
                              onClick={handleSaveEdit}
                              className="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center text-sm"
                            >
                              <Save className="w-4 h-4 mr-1" />
                              Save
                            </button>
                            <button
                              onClick={handleCancelEdit}
                              className="flex-1 border border-gray-300 dark:border-gray-600 px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-center text-sm"
                            >
                              <X className="w-4 h-4 mr-1" />
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <h3 className="font-medium text-gray-800 dark:text-white text-sm mb-1">{image.caption}</h3>
                          <p className="text-gray-600 dark:text-gray-400 text-xs mb-3">{image.alt}</p>
                          <p className="text-gray-500 dark:text-gray-500 text-xs mb-3">
                            Uploaded: {new Date(image.created_at).toLocaleDateString()}
                          </p>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEdit(image)}
                              className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center text-sm"
                            >
                              <Edit3 className="w-4 h-4 mr-1" />
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(image.id)}
                              className="flex-1 bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center text-sm"
                            >
                              <Trash2 className="w-4 h-4 mr-1" />
                              Delete
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'team' && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-6">Team Members ({teamMembers.length})</h2>
            
            {teamMembers.length === 0 ? (
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">No team members added yet. Click "Add Team Member" to get started.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teamMembers.map((member) => (
                  <div key={member.id} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                    <img
                      src={member.image_url}
                      alt={member.name}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://via.placeholder.com/400x300?text=No+Image';
                      }}
                    />
                    <div className="p-4">
                      <h3 className="font-medium text-gray-800 dark:text-white text-sm mb-1">{member.name}</h3>
                      <p className="text-blue-600 dark:text-blue-400 text-xs mb-2">{member.role}</p>
                      <div className="space-y-1 mb-3">
                        <div className="flex items-center text-xs text-gray-600 dark:text-gray-400">
                          <Mail className="w-3 h-3 mr-1" />
                          {member.email}
                        </div>
                        <div className="flex items-center text-xs text-gray-600 dark:text-gray-400">
                          <MessageCircle className="w-3 h-3 mr-1" />
                          {member.whatsapp}
                        </div>
                      </div>
                      {member.bio && (
                        <p className="text-gray-600 dark:text-gray-400 text-xs mb-3 line-clamp-2">{member.bio}</p>
                      )}
                      <p className="text-gray-500 dark:text-gray-500 text-xs mb-3">
                        Added: {new Date(member.created_at).toLocaleDateString()}
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditTeamMember(member)}
                          className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center text-sm"
                        >
                          <Edit3 className="w-4 h-4 mr-1" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteTeamMember(member.id)}
                          className="flex-1 bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center text-sm"
                        >
                          <Trash2 className="w-4 h-4 mr-1" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;