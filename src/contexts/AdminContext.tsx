import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import type { User } from '@supabase/supabase-js';
import type { TeamMember } from '../lib/supabase';

interface SlideImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  created_at: string;
  updated_at: string;
}

interface AdminContextType {
  isAuthenticated: boolean;
  admin: User | null;
  images: SlideImage[];
  teamMembers: TeamMember[];
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  uploadImage: (file: File, caption: string, alt: string) => Promise<{ success: boolean; error?: string }>;
  deleteImage: (id: string) => Promise<{ success: boolean; error?: string }>;
  updateImageCaption: (id: string, caption: string, alt: string) => Promise<{ success: boolean; error?: string }>;
  fetchImages: () => Promise<void>;
  fetchTeamMembers: () => Promise<void>;
  addTeamMember: (member: Omit<TeamMember, 'id' | 'created_at' | 'updated_at'>) => Promise<{ success: boolean; error?: string }>;
  updateTeamMember: (id: string, member: Partial<Omit<TeamMember, 'id' | 'created_at' | 'updated_at'>>) => Promise<{ success: boolean; error?: string }>;
  deleteTeamMember: (id: string) => Promise<{ success: boolean; error?: string }>;
  uploadTeamImage: (file: File) => Promise<{ success: boolean; url?: string; error?: string }>;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [admin, setAdmin] = useState<User | null>(null);
  const [images, setImages] = useState<SlideImage[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          setIsAuthenticated(true);
          setAdmin(session.user);
        }
      } catch (error) {
        console.error('Auth check error:', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        setIsAuthenticated(true);
        setAdmin(session.user);
      } else {
        setIsAuthenticated(false);
        setAdmin(null);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Fetch images from Supabase
  const fetchImages = async () => {
    try {
      if (!supabase) {
        console.warn('Supabase not configured. Using fallback images.');
        // Set some fallback images for local development
        const fallbackImages: SlideImage[] = [
          {
            id: '1',
            src: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
            alt: 'Professional workplace',
            caption: 'Professional Opportunities',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '2',
            src: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
            alt: 'Team collaboration',
            caption: 'Expert Team Support',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '3',
            src: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
            alt: 'Success story',
            caption: 'Success Stories',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ];
        setImages(fallbackImages);
        return;
      }

      const { data, error } = await supabase
        .from('photos')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching images:', error);
        return;
      }

      // Transform data to match our interface
      const transformedImages: SlideImage[] = (data || []).map(item => ({
        id: item.id.toString(),
        src: item.name, // Assuming 'name' contains the image URL
        alt: item.name || 'Slideshow image',
        caption: item.name || 'Image',
        created_at: item.created_at,
        updated_at: item.created_at
      }));

      setImages(transformedImages);
    } catch (error) {
      console.error('Error fetching images:', error);
    }
  };

  // Fetch team members from Supabase
  const fetchTeamMembers = async () => {
    try {
      if (!supabase) {
        console.warn('Supabase not configured. Using fallback team members.');
        // Set some fallback team members for local development
        const fallbackTeamMembers: TeamMember[] = [
          {
            id: '1',
            name: 'Ousman Legse Tesma',
            role: 'Owner & CEO',
            image_url: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
            email: 'rahaforeignemploymentagent@gmail.com',
            whatsapp: '+251 92 765 0320',
            bio: 'With a deep commitment to ethical recruitment, Ousman founded the agency to connect skilled workers with secure opportunities.',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '2',
            name: 'Ousman Yibrie Mohammed',
            role: 'Operations Manager',
            image_url: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
            email: 'support@rahaagency.com',
            whatsapp: '+251 92 765 0320',
            bio: 'Ousman Yibrie oversees daily operations, ensuring a smooth and supportive process for all our candidates.',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ];
        setTeamMembers(fallbackTeamMembers);
        return;
      }

      const { data, error } = await supabase
        .from('team_members')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching team members:', error);
        return;
      }

      setTeamMembers(data || []);
    } catch (error) {
      console.error('Error fetching team members:', error);
    }
  };
  // Fetch images when authenticated
  useEffect(() => {
    // Always fetch public data (images and team members) on mount
    fetchImages();
    fetchTeamMembers();
  }, []); // Empty dependency array means this runs once on mount

  // Fetch additional data when authenticated (if needed for admin features)
  useEffect(() => {
    if (isAuthenticated) {
      // Any admin-specific data fetching can go here
    }
  }, [isAuthenticated]);

  // Login function
  const login = async (email: string, password: string) => {
    try {
      if (!supabase) {
        return { success: false, error: 'Supabase not configured' };
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        return { success: false, error: error.message };
      }

      if (data.user) {
        setIsAuthenticated(true);
        setAdmin(data.user);
        return { success: true };
      }

      return { success: false, error: 'Login failed' };
    } catch (error) {
      return { success: false, error: 'An unexpected error occurred' };
    }
  };

  // Logout function
  const logout = async () => {
    try {
      if (!supabase) return;
      
      await supabase.auth.signOut();
      setIsAuthenticated(false);
      setAdmin(null);
      setImages([]);
      setTeamMembers([]);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Upload image function
  const uploadImage = async (file: File, caption: string, alt: string) => {
    try {
      if (!supabase || !isAuthenticated) {
        return { success: false, error: 'Not authenticated' };
      }

      // Generate unique filename
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;

      // Upload file to Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('slideshow-images')
        .upload(fileName, file);

      if (uploadError) {
        return { success: false, error: uploadError.message };
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('slideshow-images')
        .getPublicUrl(fileName);

      // Save image info to database
      const { data, error: dbError } = await supabase
        .from('photos')
        .insert([
          {
            name: publicUrl,
            created_at: new Date().toISOString()
          }
        ])
        .select()
        .single();

      if (dbError) {
        // Clean up uploaded file if database insert fails
        await supabase.storage.from('slideshow-images').remove([fileName]);
        return { success: false, error: dbError.message };
      }

      // Add to local state
      const newImage: SlideImage = {
        id: data.id.toString(),
        src: publicUrl,
        alt: alt || fileName,
        caption: caption || 'New Image',
        created_at: data.created_at,
        updated_at: data.created_at
      };

      setImages(prev => [newImage, ...prev]);
      return { success: true };
    } catch (error) {
      console.error('Upload error:', error);
      return { success: false, error: 'Upload failed' };
    }
  };

  // Delete image function
  const deleteImage = async (id: string) => {
    try {
      if (!supabase || !isAuthenticated) {
        return { success: false, error: 'Not authenticated' };
      }

      // Get image info first
      const imageToDelete = images.find(img => img.id === id);
      if (!imageToDelete) {
        return { success: false, error: 'Image not found' };
      }

      // Delete from database
      const { error: dbError } = await supabase
        .from('photos')
        .delete()
        .eq('id', parseInt(id));

      if (dbError) {
        return { success: false, error: dbError.message };
      }

      // Extract filename from URL and delete from storage
      try {
        const url = new URL(imageToDelete.src);
        const fileName = url.pathname.split('/').pop();
        if (fileName) {
          await supabase.storage.from('slideshow-images').remove([fileName]);
        }
      } catch (storageError) {
        console.warn('Could not delete file from storage:', storageError);
      }

      // Remove from local state
      setImages(prev => prev.filter(img => img.id !== id));
      return { success: true };
    } catch (error) {
      console.error('Delete error:', error);
      return { success: false, error: 'Delete failed' };
    }
  };

  // Update image caption function
  const updateImageCaption = async (id: string, caption: string, alt: string) => {
    try {
      if (!supabase || !isAuthenticated) {
        return { success: false, error: 'Not authenticated' };
      }

      // For now, we'll just update the local state since the photos table 
      // only has 'name' field. In a real implementation, you'd want to add 
      // caption and alt fields to the database schema.
      setImages(prev => prev.map(img => 
        img.id === id ? { ...img, caption, alt, updated_at: new Date().toISOString() } : img
      ));

      return { success: true };
    } catch (error) {
      console.error('Update error:', error);
      return { success: false, error: 'Update failed' };
    }
  };

  // Add team member function
  const addTeamMember = async (member: Omit<TeamMember, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      if (!supabase || !isAuthenticated) {
        return { success: false, error: 'Not authenticated' };
      }

      const { data, error } = await supabase
        .from('team_members')
        .insert([{
          name: member.name,
          role: member.role,
          image_url: member.image_url,
          email: member.email,
          whatsapp: member.whatsapp,
          bio: member.bio
        }])
        .select()
        .single();

      if (error) {
        return { success: false, error: error.message };
      }

      // Add to local state
      const newTeamMember: TeamMember = {
        id: data.id.toString(),
        name: data.name,
        role: data.role,
        image_url: data.image_url,
        email: data.email,
        whatsapp: data.whatsapp,
        bio: data.bio,
        created_at: data.created_at,
        updated_at: data.updated_at
      };

      setTeamMembers(prev => [newTeamMember, ...prev]);
      return { success: true };
    } catch (error) {
      console.error('Add team member error:', error);
      return { success: false, error: 'Failed to add team member' };
    }
  };

  // Update team member function
  const updateTeamMember = async (id: string, member: Partial<Omit<TeamMember, 'id' | 'created_at' | 'updated_at'>>) => {
    try {
      if (!supabase || !isAuthenticated) {
        return { success: false, error: 'Not authenticated' };
      }

      const { data, error } = await supabase
        .from('team_members')
        .update({
          ...(member.name && { name: member.name }),
          ...(member.role && { role: member.role }),
          ...(member.image_url && { image_url: member.image_url }),
          ...(member.email && { email: member.email }),
          ...(member.whatsapp && { whatsapp: member.whatsapp }),
          ...(member.bio !== undefined && { bio: member.bio }),
          updated_at: new Date().toISOString()
        })
        .eq('id', parseInt(id))
        .select()
        .single();

      if (error) {
        return { success: false, error: error.message };
      }

      // Update local state
      setTeamMembers(prev => prev.map(tm => 
        tm.id === id ? {
          ...tm,
          name: data.name,
          role: data.role,
          image_url: data.image_url,
          email: data.email,
          whatsapp: data.whatsapp,
          bio: data.bio,
          updated_at: data.updated_at
        } : tm
      ));

      return { success: true };
    } catch (error) {
      console.error('Update team member error:', error);
      return { success: false, error: 'Failed to update team member' };
    }
  };

  // Delete team member function
  const deleteTeamMember = async (id: string) => {
    try {
      if (!supabase || !isAuthenticated) {
        return { success: false, error: 'Not authenticated' };
      }

      // Get team member info first for cleanup
      const memberToDelete = teamMembers.find(tm => tm.id === id);
      if (!memberToDelete) {
        return { success: false, error: 'Team member not found' };
      }

      // Delete from database
      const { error: dbError } = await supabase
        .from('team_members')
        .delete()
        .eq('id', parseInt(id));

      if (dbError) {
        return { success: false, error: dbError.message };
      }

      // Extract filename from URL and delete from storage
      if (memberToDelete.image_url) {
        try {
          const url = new URL(memberToDelete.image_url);
          const fileName = url.pathname.split('/').pop();
          if (fileName) {
            await supabase.storage.from('team-images').remove([fileName]);
          }
        } catch (storageError) {
          console.warn('Could not delete file from storage:', storageError);
        }
      }

      // Remove from local state
      setTeamMembers(prev => prev.filter(tm => tm.id !== id));
      return { success: true };
    } catch (error) {
      console.error('Delete team member error:', error);
      return { success: false, error: 'Failed to delete team member' };
    }
  };

  // Upload team image function
  const uploadTeamImage = async (file: File) => {
    try {
      if (!supabase || !isAuthenticated) {
        return { success: false, error: 'Not authenticated' };
      }

      // Validate file
      if (!file.type.startsWith('image/')) {
        return { success: false, error: 'Please select an image file' };
      }

      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        return { success: false, error: 'Image size must be less than 5MB' };
      }

      // Generate unique filename
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;

      // Upload file to Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('team-images')
        .upload(fileName, file);

      if (uploadError) {
        return { success: false, error: uploadError.message };
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('team-images')
        .getPublicUrl(fileName);

      return { success: true, url: publicUrl };
    } catch (error) {
      console.error('Upload team image error:', error);
      return { success: false, error: 'Upload failed' };
    }
  };

  return (
    <AdminContext.Provider value={{
      isAuthenticated,
      admin,
      images,
      teamMembers,
      loading,
      login,
      logout,
      uploadImage,
      deleteImage,
      updateImageCaption,
      fetchImages,
      fetchTeamMembers,
      addTeamMember,
      updateTeamMember,
      deleteTeamMember,
      uploadTeamImage
    }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};