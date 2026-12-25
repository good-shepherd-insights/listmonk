import React, { CSSProperties, useEffect, useRef, useState } from 'react';

import { Box } from '@mui/material';

import { useInspectorBelow } from '../../../../App/InspectorDrawer/useInspectorBelow';
import { useCurrentBlockId } from '../../../editor/EditorBlock';
import { setSelectedBlockId, useInspectorDrawerOpen, useSelectedBlockId } from '../../../editor/EditorContext';

import TuneMenu from './TuneMenu';

type TEditorBlockWrapperProps = {
  children: JSX.Element;
};

export default function EditorBlockWrapper({ children }: TEditorBlockWrapperProps) {
  const selectedBlockId = useSelectedBlockId();
  const [mouseInside, setMouseInside] = useState(false);
  const blockId = useCurrentBlockId();
  const inspectorBelow = useInspectorBelow();
  const inspectorDrawerOpen = useInspectorDrawerOpen();
  const ref = useRef<HTMLDivElement>(null);
  const selected = selectedBlockId === blockId;

  // The panel that opens below shrinks the e-mail area, so keep the selected block in view.
  useEffect(() => {
    if (selected && inspectorBelow && inspectorDrawerOpen) {
      ref.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [selected, inspectorBelow, inspectorDrawerOpen]);

  let outline: CSSProperties['outline'];
  if (selected) {
    outline = '2px solid rgba(22,23,27, 1)';
  } else if (mouseInside) {
    outline = '2px solid rgba(22,23,27, 0.3)';
  }

  const renderMenu = () => {
    if (!selected) {
      return null;
    }
    return <TuneMenu blockId={blockId} />;
  };

  return (
    <Box
      ref={ref}
      sx={{
        position: 'relative',
        maxWidth: '100%',
        outlineOffset: '-1px',
        outline,
      }}
      onMouseEnter={(ev) => {
        setMouseInside(true);
        ev.stopPropagation();
      }}
      onMouseLeave={() => {
        setMouseInside(false);
      }}
      onClick={(ev) => {
        setSelectedBlockId(blockId);
        ev.stopPropagation();
        ev.preventDefault();
      }}
    >
      {renderMenu()}
      {children}
    </Box>
  );
}
