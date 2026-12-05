import React, { useState } from 'react';
import {
  Search,
  CheckCircle2,
  Compass,
  Cpu,
  Globe,
  Layers,
  ArrowDownCircle,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';
import bhoomiFullImg from '../assets/bhoomisetu_full.jpg';
import ncetImg from '../assets/ncet_lostfound.jpg';
import './ProjectPreviews.css';

/**
 * High-fidelity, authentic interface previews representing each project's real functionality.
 * Supports the user's combined full-page screenshot for BhoomiSetu and actual screenshot for NCET.
 */
export default function ProjectPreview({ projectId, variant = 'card' }) {
  const [bhoomiTab, setBhoomiTab] = useState('full'); // 'full' | 'pipeline'
  const [ncetTab, setNcetTab] = useState('screenshot'); // 'screenshot' | 'feed'

  switch (projectId) {
    case 'bhoomisetu':
      return (
        <div className={`preview-container preview-bhoomisetu ${variant}`}>
          {/* Top Bar with Window Controls & View Mode Toggles */}
          <div className="preview-top-bar">
            <div className="preview-window-dots">
              <span className="dot dot-red" />
              <span className="dot dot-amber" />
              <span className="dot dot-green" />
            </div>

            <div className="preview-url-pill">
              <Globe size={11} className="url-globe-icon" />
              <span>bhoomisetu.karnataka.gov.in</span>
            </div>

            <div className="preview-tab-pills">
              <button
                className={`preview-tab-btn ${bhoomiTab === 'full' ? 'active' : ''}`}
                onClick={(e) => { e.stopPropagation(); setBhoomiTab('full'); }}
                title="Full Page Live View"
              >
                <span>Live Site</span>
              </button>
              <button
                className={`preview-tab-btn ${bhoomiTab === 'pipeline' ? 'active' : ''}`}
                onClick={(e) => { e.stopPropagation(); setBhoomiTab('pipeline'); }}
                title="OCR Pipeline Engine"
              >
                <span>OCR Engine</span>
              </button>
            </div>
          </div>

          {/* Tab 1: Scrollable Full Page Screenshot */}
          {bhoomiTab === 'full' && (
            <div className="bhoomi-full-scroll-container">
              <div className="scroll-indicator-overlay">
                <ArrowDownCircle size={13} className="bounce-arrow" />
                <span>Scroll to explore full page</span>
              </div>
              <img
                src={bhoomiFullImg}
                alt="BhoomiSetu Full Landing Page (Hero, Portals & Architecture)"
                className="bhoomi-full-img"
                loading="eager"
              />
            </div>
          )}

          {/* Tab 2: OCR Extraction Engine Pipeline */}
          {bhoomiTab === 'pipeline' && (
            <div className="bhoomi-dashboard-body">
              {/* Left: Scanned Land Document with Detected Bounding Boxes */}
              <div className="bhoomi-doc-pane">
                <div className="doc-page-mock">
                  <div className="doc-govt-seal">
                    <div className="seal-circle" />
                    <div className="seal-lines" />
                  </div>
                  <div className="doc-ocr-box box-1">
                    <span className="ocr-tag">SURVEY_NO</span>
                    <div className="doc-text-line bold">SURVEY NO. 142/3A</div>
                  </div>
                  <div className="doc-ocr-box box-2">
                    <span className="ocr-tag">OWNER_NAME</span>
                    <div className="doc-text-line">NAME: SANJAY N V (DEED #8821)</div>
                  </div>
                  <div className="doc-ocr-box box-3">
                    <span className="ocr-tag">EXTENT_MEASURE</span>
                    <div className="doc-text-line">EXTENT: 02 ACRES 14 GUNTAS</div>
                  </div>
                  <div className="doc-watermark">LAND RECORD DIGITIZED</div>
                </div>
              </div>

              {/* Right: Real-time OCR Extraction Parameters */}
              <div className="bhoomi-metrics-pane">
                <div className="metrics-header">
                  <span className="metrics-eyebrow">EXTRACTION CONFIDENCE</span>
                  <span className="metrics-score">98.4%</span>
                </div>

                <div className="metrics-steps-list">
                  <div className="metric-step-row done">
                    <CheckCircle2 size={13} className="step-check" />
                    <span className="step-name">PyMuPDF Rasterizer</span>
                    <span className="step-val">300 DPI</span>
                  </div>
                  <div className="metric-step-row done">
                    <CheckCircle2 size={13} className="step-check" />
                    <span className="step-name">OpenCV Deskew</span>
                    <span className="step-val">-0.42°</span>
                  </div>
                  <div className="metric-step-row done">
                    <CheckCircle2 size={13} className="step-check" />
                    <span className="step-name">PaddleOCR Detection</span>
                    <span className="step-val">14 Boxes</span>
                  </div>
                  <div className="metric-step-row active">
                    <CheckCircle2 size={13} className="step-check" />
                    <span className="step-name">MySQL Schema Validation</span>
                    <span className="step-val">VALID</span>
                  </div>
                </div>

                <div className="extracted-json-preview">
                  <span className="json-prop">"survey_no"</span>: <span className="json-str">"142/3A"</span>,
                  <br />
                  <span className="json-prop">"deed_status"</span>: <span className="json-val">"AUTHENTICATED"</span>
                </div>
              </div>
            </div>
          )}
        </div>
      );

    case 'ncet-lost-found':
      return (
        <div className={`preview-container preview-lostfound ${variant}`}>
          <div className="preview-top-bar">
            <div className="preview-window-dots">
              <span className="dot dot-red" />
              <span className="dot dot-amber" />
              <span className="dot dot-green" />
            </div>

            <div className="preview-url-pill">
              <Globe size={11} className="url-globe-icon" />
              <span>ncet-lostfound.web.app</span>
            </div>

            <div className="preview-tab-pills">
              <button
                className={`preview-tab-btn ${ncetTab === 'screenshot' ? 'active' : ''}`}
                onClick={(e) => { e.stopPropagation(); setNcetTab('screenshot'); }}
              >
                <span>Portal View</span>
              </button>
              <button
                className={`preview-tab-btn ${ncetTab === 'feed' ? 'active' : ''}`}
                onClick={(e) => { e.stopPropagation(); setNcetTab('feed'); }}
              >
                <span>Live Feed</span>
              </button>
            </div>
          </div>

          {/* Tab 1: Real Project Screenshot */}
          {ncetTab === 'screenshot' && (
            <div className="ncet-screenshot-container">
              <img
                src={ncetImg}
                alt="NCET Lost and Found Web Portal"
                className="ncet-screenshot-img"
                loading="eager"
              />
            </div>
          )}

          {/* Tab 2: Campus Feed Mockup */}
          {ncetTab === 'feed' && (
            <div className="lostfound-body">
              <div className="lostfound-search-bar">
                <Search size={13} className="search-icon" />
                <span className="search-placeholder">Search lost ID cards, electronics, keys...</span>
              </div>

              <div className="lostfound-items-list">
                <div className="lost-item-card">
                  <div className="item-icon-box">
                    <ShieldCheck size={14} className="accent-blue-icon" />
                  </div>
                  <div className="item-details">
                    <span className="item-title">College ID Card (CSE Dept)</span>
                    <span className="item-loc">Lab Block 3 • Reported Today</span>
                  </div>
                  <span className="item-status pending">Unclaimed</span>
                </div>

                <div className="lost-item-card">
                  <div className="item-icon-box">
                    <Layers size={14} className="accent-purple-icon" />
                  </div>
                  <div className="item-details">
                    <span className="item-title">Scientific Calculator fx-991EX</span>
                    <span className="item-loc">NCET Library 2nd Floor</span>
                  </div>
                  <span className="item-status match">Verified</span>
                </div>
              </div>
            </div>
          )}
        </div>
      );

    case 'wifi-shopping-guide':
      return (
        <div className={`preview-container preview-wifi ${variant}`}>
          <div className="preview-top-bar">
            <div className="preview-window-dots">
              <span className="dot dot-red" />
              <span className="dot dot-amber" />
              <span className="dot dot-green" />
            </div>
            <span className="preview-window-title">Indoor Navigator • Store Grid</span>
            <div className="preview-badge-live">
              <span className="signal-dot" />
              <span>RSSI -48 dBm</span>
            </div>
          </div>

          <div className="wifi-grid-body">
            <div className="store-aisle-map">
              <div className="aisle-lane aisle-1">AISLE 1</div>
              <div className="aisle-lane aisle-2">AISLE 2</div>
              <div className="aisle-lane aisle-target">
                <span className="target-pulse" />
                <span>TARGET: SHELF 4</span>
              </div>
              <div className="aisle-lane aisle-3">AISLE 3</div>

              <div className="nav-path-line" />
              <div className="shopper-beacon">
                <div className="beacon-radar" />
                <div className="beacon-core" />
              </div>
            </div>

            <div className="wifi-route-meta">
              <Compass size={13} className="compass-icon" />
              <span>Route: Aisle 2 ➔ Turn Right ➔ Shelf 4 (12m ahead)</span>
            </div>
          </div>
        </div>
      );

    case 'restaurant-inventory':
      return (
        <div className={`preview-container preview-inventory ${variant}`}>
          <div className="preview-top-bar">
            <div className="preview-window-dots">
              <span className="dot dot-red" />
              <span className="dot dot-amber" />
              <span className="dot dot-green" />
            </div>
            <span className="preview-window-title">Restaurant Costing & Inventory v1.0</span>
            <span className="preview-tag-pill green">SYSTEM ACTIVE</span>
          </div>

          <div className="inventory-body">
            <div className="inventory-stats-row">
              <div className="inv-stat-card">
                <span className="inv-stat-label">Stock Status</span>
                <span className="inv-stat-val">94.2%</span>
              </div>
              <div className="inv-stat-card">
                <span className="inv-stat-label">Recipe Margin</span>
                <span className="inv-stat-val">68.5%</span>
              </div>
              <div className="inv-stat-card warning">
                <span className="inv-stat-label">Low Stock</span>
                <span className="inv-stat-val warn">2 Items</span>
              </div>
            </div>

            <div className="inventory-table-mock">
              <div className="table-header-row">
                <span>INGREDIENT</span>
                <span>ON HAND</span>
                <span>STATUS</span>
              </div>
              <div className="table-data-row">
                <span className="ing-name">Basmati Rice (Grade A)</span>
                <span>48.0 kg</span>
                <span className="tag-ok">Optimal</span>
              </div>
              <div className="table-data-row warn">
                <span className="ing-name">Dairy Butter (Salted)</span>
                <span>2.4 kg</span>
                <span className="tag-reorder">Re-order</span>
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}
