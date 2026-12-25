import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://nmrkvpfkjatnfuqzzskz.supabase.co';
const supabaseAnonKey = 'sb_publishable_0HAkwW4jth2-SOpS2VnHiQ_U4FzkCbj';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Middleware to verify Supabase JWT token and extract user ID
 * Rejects requests without valid authentication
 */
export const requireAuth = async (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ 
        error: 'Unauthorized',
        message: 'No authentication token provided' 
      });
    }

    const token = authHeader.replace('Bearer ', '');

    // Verify token with Supabase
    const { data: { user }, error } = await supabase.auth.getUser(token);

    if (error || !user) {
      return res.status(401).json({ 
        error: 'Unauthorized',
        message: 'Invalid or expired token' 
      });
    }

    // Attach user ID to request object (taken from verified token only)
    req.userId = user.id;
    req.user = user;

    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(401).json({ 
      error: 'Unauthorized',
      message: 'Authentication failed' 
    });
  }
};
