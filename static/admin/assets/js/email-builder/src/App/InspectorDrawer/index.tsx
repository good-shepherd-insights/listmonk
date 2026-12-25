import React from 'react';

import {
  Box, Drawer, Tab, Tabs,
} from '@mui/material';

import { setSidebarTab, useInspectorDrawerOpen, useSelectedSidebarTab } from '../../documents/editor/EditorContext';

import ConfigurationPanel from './ConfigurationPanel';
import StylesPanel from './StylesPanel';
import { useInspectorBelow } from './useInspectorBelow';

export const INSPECTOR_DRAWER_WIDTH = 320;
// Share of the editor's height the panel takes when it opens from the bottom, in %.
export const INSPECTOR_DRAWER_HEIGHT = 45;

export default function InspectorDrawer() {
  const selectedSidebarTab = useSelectedSidebarTab();
  const inspectorDrawerOpen = useInspectorDrawerOpen();
  const below = useInspectorBelow();
  const width = below ? '100%' : INSPECTOR_DRAWER_WIDTH;

  const renderCurrentSidebarPanel = () => {
    switch (selectedSidebarTab) {
      case 'block-configuration':
        return <ConfigurationPanel />;
      case 'styles':
        return <StylesPanel />;
    }
  };

  return (
    <Drawer
      variant="persistent"
      anchor={below ? 'bottom' : 'right'}
      className="sidebar"
      open={inspectorDrawerOpen}
      sx={{
        width: inspectorDrawerOpen ? width : 0,
      }}
      // Make the drawer relative to the wrapper instead of body.
      PaperProps={{ style: { position: 'absolute', zIndex: 0, height: below ? `${INSPECTOR_DRAWER_HEIGHT}%` : '100%' } }}
      ModalProps={{
        container: document.querySelector('.email-builder-container'),
        style: { position: 'absolute', zIndex: 0 },
      }}
    >
      <Box sx={{
        width, height: 49, borderBottom: 1, borderColor: 'divider',
      }}
      >
        <Box px={2}>
          <Tabs value={selectedSidebarTab} onChange={(_, v) => setSidebarTab(v)}>
            <Tab value="styles" label="Styles" />
            <Tab value="block-configuration" label="Inspect" />
          </Tabs>
        </Box>
      </Box>
      <Box sx={{ width, height: 'calc(100% - 49px)', overflow: 'auto' }}>
        {renderCurrentSidebarPanel()}
      </Box>
    </Drawer>
  );
}
