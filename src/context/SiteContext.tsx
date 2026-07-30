import React, { createContext, useContext, useState, useEffect } from 'react';
import { SiteConfig, InternetPlan, Post, ConsultationLead, CustomerReview, TickerItem, ApplianceItem } from '../types';
import {
  initialSiteConfig,
  initialPlans,
  initialPosts,
  initialReviews,
  initialLeads,
  initialTickerItems,
  initialAppliances
} from '../data/initialData';

interface SiteContextType {
  siteConfig: SiteConfig;
  plans: InternetPlan[];
  posts: Post[];
  leads: ConsultationLead[];
  reviews: CustomerReview[];
  tickerItems: TickerItem[];
  appliances: ApplianceItem[];
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
  isLoadedFromServer: boolean;
  
  // Customizer & Site Config Actions
  updateSiteConfig: (newConfig: Partial<SiteConfig>) => void;
  resetAllData: () => void;
  saveAllToServer: () => Promise<{ success: boolean; isStaticHost?: boolean }>;
  exportAllDataJSON: () => void;
  importAllDataJSON: (importedData: any) => boolean;

  // Appliance / Gift Actions
  addAppliance: (appliance: Omit<ApplianceItem, 'id'>) => void;
  updateAppliance: (id: string, updated: Partial<ApplianceItem>) => void;
  deleteAppliance: (id: string) => void;

  // Post Actions
  addPost: (post: Omit<Post, 'id' | 'views' | 'date'>) => void;
  updatePost: (id: string, updated: Partial<Post>) => void;
  deletePost: (id: string) => void;

  // Plan Actions
  addPlan: (plan: Omit<InternetPlan, 'id'>) => void;
  updatePlan: (id: string, updated: Partial<InternetPlan>) => void;
  deletePlan: (id: string) => void;

  // Lead Actions
  addLead: (lead: Omit<ConsultationLead, 'id' | 'createdAt' | 'status'>) => void;
  updateLeadStatus: (id: string, status: ConsultationLead['status'], memo?: string) => void;
  deleteLead: (id: string) => void;

  // Review Actions
  addReview: (review: Omit<CustomerReview, 'id' | 'date' | 'verified'>) => void;
  updateReview: (id: string, updated: Partial<CustomerReview>) => void;
  deleteReview: (id: string) => void;
}

const STORAGE_KEYS = {
  CONFIG: 'nag_site_config_v5',
  PLANS: 'nag_plans_v2',
  POSTS: 'nag_posts_v3',
  LEADS: 'nag_leads_v2',
  REVIEWS: 'nag_reviews_v3',
  APPLIANCES: 'nag_appliances_v2'
};

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CONFIG);
      return saved ? JSON.parse(saved) : initialSiteConfig;
    } catch {
      return initialSiteConfig;
    }
  });

  const [plans, setPlans] = useState<InternetPlan[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PLANS);
      return saved ? JSON.parse(saved) : initialPlans;
    } catch {
      return initialPlans;
    }
  });

  const [posts, setPosts] = useState<Post[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.POSTS);
      return saved ? JSON.parse(saved) : initialPosts;
    } catch {
      return initialPosts;
    }
  });

  const [leads, setLeads] = useState<ConsultationLead[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LEADS);
      return saved ? JSON.parse(saved) : initialLeads;
    } catch {
      return initialLeads;
    }
  });

  const [reviews, setReviews] = useState<CustomerReview[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.REVIEWS);
      return saved ? JSON.parse(saved) : initialReviews;
    } catch {
      return initialReviews;
    }
  });

  const [appliances, setAppliances] = useState<ApplianceItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.APPLIANCES);
      if (saved) {
        const parsed = JSON.parse(saved);
        // If cached appliances contain outdated unsplash URLs or unencoded Korean filenames, reset to initialAppliances
        const hasOutdatedUrls = parsed.some((item: any) => 
          !item.image || 
          item.image.includes('unsplash.com') || 
          /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(item.image) ||
          item.image.includes('lactofit_gold_178') ||
          item.image.includes('user_photo')
        );
        if (hasOutdatedUrls) {
          localStorage.setItem(STORAGE_KEYS.APPLIANCES, JSON.stringify(initialAppliances));
          return initialAppliances;
        }
        return parsed;
      }
      return initialAppliances;
    } catch {
      return initialAppliances;
    }
  });

  const [tickerItems] = useState<TickerItem[]>(initialTickerItems);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isLoadedFromServer, setIsLoadedFromServer] = useState<boolean>(false);

  // Initial Sync from Backend Server Store (/api/store)
  useEffect(() => {
    fetch('/api/store')
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.includes('application/json')) {
          return res.json();
        }
        return null;
      })
      .then((res) => {
        if (res && res.success && res.data) {
          if (res.data.siteConfig) {
            setSiteConfig(res.data.siteConfig);
            localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(res.data.siteConfig));
          }
          if (res.data.plans) {
            setPlans(res.data.plans);
            localStorage.setItem(STORAGE_KEYS.PLANS, JSON.stringify(res.data.plans));
          }
          if (res.data.posts) {
            setPosts(res.data.posts);
            localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(res.data.posts));
          }
          if (res.data.leads) {
            setLeads(res.data.leads);
            localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(res.data.leads));
          }
          if (res.data.reviews) {
            setReviews(res.data.reviews);
            localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(res.data.reviews));
          }
          if (res.data.appliances) {
            setAppliances(res.data.appliances);
            localStorage.setItem(STORAGE_KEYS.APPLIANCES, JSON.stringify(res.data.appliances));
          }
        }
      })
      .catch((err) => {
        console.warn('Backend store fetch fallback:', err);
      })
      .finally(() => {
        setIsLoadedFromServer(true);
      });
  }, []);

  // Helper function to sync with backend server
  const saveToServer = (dataToSync: Record<string, any>) => {
    fetch('/api/store', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dataToSync)
    })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.includes('application/json')) {
          return res.json();
        }
        return null;
      })
      .catch((err) => console.warn('Save to server silent fallback:', err));
  };

  // Explicit Save All to Server Function for Admin
  const saveAllToServer = async (): Promise<{ success: boolean; isStaticHost?: boolean }> => {
    // LocalStorage sync always
    localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(siteConfig));
    localStorage.setItem(STORAGE_KEYS.PLANS, JSON.stringify(plans));
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(leads));
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
    localStorage.setItem(STORAGE_KEYS.APPLIANCES, JSON.stringify(appliances));

    try {
      const payload = {
        siteConfig,
        plans,
        posts,
        leads,
        reviews,
        appliances
      };
      const res = await fetch('/api/store', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = await res.json();
        return { success: !!data.success };
      } else {
        // Static hosting like Netlify (where /api/store is rewriten to index.html)
        return { success: true, isStaticHost: true };
      }
    } catch (err) {
      console.warn('saveAllToServer static fallback:', err);
      return { success: true, isStaticHost: true };
    }
  };

  // Export JSON backup file
  const exportAllDataJSON = () => {
    const data = {
      siteConfig,
      plans,
      posts,
      leads,
      reviews,
      appliances
    };
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `nag_network_site_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import JSON backup file
  const importAllDataJSON = (importedData: any): boolean => {
    try {
      if (importedData.siteConfig) setSiteConfig(importedData.siteConfig);
      if (importedData.plans) setPlans(importedData.plans);
      if (importedData.posts) setPosts(importedData.posts);
      if (importedData.leads) setLeads(importedData.leads);
      if (importedData.reviews) setReviews(importedData.reviews);
      if (importedData.appliances) setAppliances(importedData.appliances);

      if (importedData.siteConfig) localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(importedData.siteConfig));
      if (importedData.plans) localStorage.setItem(STORAGE_KEYS.PLANS, JSON.stringify(importedData.plans));
      if (importedData.posts) localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(importedData.posts));
      if (importedData.leads) localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(importedData.leads));
      if (importedData.reviews) localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(importedData.reviews));
      if (importedData.appliances) localStorage.setItem(STORAGE_KEYS.APPLIANCES, JSON.stringify(importedData.appliances));

      return true;
    } catch (err) {
      console.error('Import JSON error:', err);
      return false;
    }
  };

  // Sync with LocalStorage & Server (Only AFTER initial server load completes)
  useEffect(() => {
    if (!isLoadedFromServer) return;
    localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(siteConfig));
    saveToServer({ siteConfig });
  }, [siteConfig, isLoadedFromServer]);

  useEffect(() => {
    if (!isLoadedFromServer) return;
    localStorage.setItem(STORAGE_KEYS.PLANS, JSON.stringify(plans));
    saveToServer({ plans });
  }, [plans, isLoadedFromServer]);

  useEffect(() => {
    if (!isLoadedFromServer) return;
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    saveToServer({ posts });
  }, [posts, isLoadedFromServer]);

  useEffect(() => {
    if (!isLoadedFromServer) return;
    localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(leads));
    saveToServer({ leads });
  }, [leads, isLoadedFromServer]);

  useEffect(() => {
    if (!isLoadedFromServer) return;
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
    saveToServer({ reviews });
  }, [reviews, isLoadedFromServer]);

  useEffect(() => {
    if (!isLoadedFromServer) return;
    localStorage.setItem(STORAGE_KEYS.APPLIANCES, JSON.stringify(appliances));
    saveToServer({ appliances });
  }, [appliances, isLoadedFromServer]);

  // Actions
  const updateSiteConfig = (newConfig: Partial<SiteConfig>) => {
    setSiteConfig((prev) => ({ ...prev, ...newConfig }));
  };

  const resetAllData = () => {
    setSiteConfig(initialSiteConfig);
    setPlans(initialPlans);
    setPosts(initialPosts);
    setLeads(initialLeads);
    setReviews(initialReviews);
    setAppliances(initialAppliances);
    localStorage.clear();
  };

  const addAppliance = (itemData: Omit<ApplianceItem, 'id'>) => {
    const newItem: ApplianceItem = {
      ...itemData,
      id: 'appliance-' + Date.now()
    };
    setAppliances((prev) => [...prev, newItem]);
  };

  const updateAppliance = (id: string, updated: Partial<ApplianceItem>) => {
    setAppliances((prev) => prev.map((a) => (a.id === id ? { ...a, ...updated } : a)));
  };

  const deleteAppliance = (id: string) => {
    setAppliances((prev) => prev.filter((a) => a.id !== id));
  };

  const addPost = (newPostData: Omit<Post, 'id' | 'views' | 'date'>) => {
    const newPost: Post = {
      ...newPostData,
      id: 'post-' + Date.now(),
      views: 0,
      date: new Date().toISOString().split('T')[0]
    };
    setPosts((prev) => [newPost, ...prev]);
  };

  const updatePost = (id: string, updated: Partial<Post>) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updated } : p)));
  };

  const deletePost = (id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const addPlan = (newPlanData: Omit<InternetPlan, 'id'>) => {
    const newPlan: InternetPlan = {
      ...newPlanData,
      id: 'plan-' + Date.now()
    };
    setPlans((prev) => [...prev, newPlan]);
  };

  const updatePlan = (id: string, updated: Partial<InternetPlan>) => {
    setPlans((prev) => prev.map((p) => (p.id === id ? { ...p, ...updated } : p)));
  };

  const deletePlan = (id: string) => {
    setPlans((prev) => prev.filter((p) => p.id !== id));
  };

  const addLead = (leadData: Omit<ConsultationLead, 'id' | 'createdAt' | 'status'>) => {
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const newLead: ConsultationLead = {
      ...leadData,
      id: 'lead-' + Date.now(),
      status: '접수완료',
      createdAt: formattedDate
    };
    setLeads((prev) => [newLead, ...prev]);

    // Submit consultation lead data to Formspree endpoint
    const endpoint = siteConfig.formspreeUrl || 'https://formspree.io/f/mwvgyddg';
    if (endpoint) {
      fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `[엔에이지네트워크] 신규 인터넷/TV 상담 접수 - ${leadData.name}`,
          성함: leadData.name,
          연락처: leadData.phone,
          선호통신사: leadData.carrierPreference,
          희망요금제: leadData.planPreference,
          통화희망시간: leadData.preferredTime,
          요청메모: leadData.memo || '-',
          접수일시: formattedDate
        })
      }).catch((err) => {
        console.error('Formspree submission error:', err);
      });
    }
  };

  const updateLeadStatus = (id: string, status: ConsultationLead['status'], memo?: string) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status, memo: memo !== undefined ? memo : l.memo } : l))
    );
  };

  const deleteLead = (id: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  const addReview = (reviewData: Omit<CustomerReview, 'id' | 'date' | 'verified'>) => {
    const newReview: CustomerReview = {
      ...reviewData,
      id: 'rev-' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      verified: true
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  const updateReview = (id: string, updated: Partial<CustomerReview>) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, ...updated } : r)));
  };

  const deleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <SiteContext.Provider
      value={{
        siteConfig,
        plans,
        posts,
        leads,
        reviews,
        tickerItems,
        appliances,
        isAdmin,
        setIsAdmin,
        isLoadedFromServer,
        updateSiteConfig,
        resetAllData,
        saveAllToServer,
        exportAllDataJSON,
        importAllDataJSON,
        addAppliance,
        updateAppliance,
        deleteAppliance,
        addPost,
        updatePost,
        deletePost,
        addPlan,
        updatePlan,
        deletePlan,
        addLead,
        updateLeadStatus,
        deleteLead,
        addReview,
        updateReview,
        deleteReview
      }}
    >
      {children}
    </SiteContext.Provider>
  );
};

export const useSiteContext = () => {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error('useSiteContext must be used within a SiteProvider');
  }
  return context;
};
