import { useEffect, useRef } from 'react';

const withSectionLogger = (WrappedComponent, sectionName) => {
  const resolvedName =
    sectionName ||
    WrappedComponent.displayName ||
    WrappedComponent.name ||
    'Section';

  function LoggedSection(props) {
    const mountTimestampRef = useRef(0);

    useEffect(() => {
      mountTimestampRef.current = performance.now();
      return () => {
        const durationMs = Math.round(
          performance.now() - mountTimestampRef.current
        );
        if (import.meta.env.DEV) {
          console.info(
            `[Portfolio] ${resolvedName} active for ${durationMs}ms`
          );
        }
      };
    }, []);

    return <WrappedComponent {...props} />;
  }

  LoggedSection.displayName = `withSectionLogger(${resolvedName})`;

  return LoggedSection;
};

export default withSectionLogger;
