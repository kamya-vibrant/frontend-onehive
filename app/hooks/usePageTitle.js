import { useDispatch } from 'react-redux';
import { setTitle, setHeaderConfig } from '../store/headerSlice';
import { useEffect, useMemo } from 'react';

export const usePageTitle = (title, options = {}) => {
  const dispatch = useDispatch();
  
  const config = useMemo(() => ({
    title,
    showBackButton: options.showBackButton || false,
    backButtonLink: options.backButtonLink || '/'
  }), [title, options.showBackButton, options.backButtonLink]);
  
  useEffect(() => {
    dispatch(setHeaderConfig(config));
  }, [dispatch, config]);
};