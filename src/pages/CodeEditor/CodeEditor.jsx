import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileCode,
  FileText,
  FileType,
  FolderOpen,
  Info,
  Keyboard,
  Palette,
  PanelLeft,
  Play,
  RotateCcw,
  Save,
  Send,
  Terminal,
  Trash2,
  X,
} from 'lucide-react';
import Badge from '@/components/Badge';
import Button from '@/components/Button';
import EmptyState from '@/components/EmptyState';
import Skeleton from '@/components/Skeleton';
import { contentService } from '@/services/dashboardService';
import { useAsync } from '@/hooks/useAsync';
import { cx } from '@/utils/cx';
import styles from './CodeEditor.module.scss';

const SHORTCUTS = [
  { keys: 'Ctrl + Enter', action: 'executar' },
  { keys: 'Ctrl + S', action: 'guardar' },
  { keys: 'Tab', action: 'indentar' },
];

const stamp = () => new Date().toLocaleTimeString('pt-PT', { hour12: false });

const fileIcon = (id = '') => {
  if (id.endsWith('.html') || id.endsWith('.htm')) return FileType;
  if (id.endsWith('.css')) return Palette;
  return FileCode;
};

const CodeEditor = () => {
  const location = useLocation();
  const { data: workspace, loading, error } = useAsync(() => contentService.getEditorWorkspace(), {
    initialData: null,
  });

  const [files, setFiles] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [openTabs, setOpenTabs] = useState([]);
  const [consoleLines, setConsoleLines] = useState([]);
  const [bottomTab, setBottomTab] = useState('consola');
  const [bottomOpen, setBottomOpen] = useState(true);
  const [explorerOpen, setExplorerOpen] = useState(false);
  const [docsOpen, setDocsOpen] = useState(false);
  const [openFilesOpen, setOpenFilesOpen] = useState(true);
  const [docActiveId, setDocActiveId] = useState(null);
  const [cursor, setCursor] = useState({ line: 1, col: 1 });
  const [status, setStatus] = useState(null);

  const seeded = useRef(false);
  const statusTimer = useRef(null);
  const textareaRef = useRef(null);

  const docs = workspace?.docs ?? [];

  useEffect(() => {
    if (!workspace || seeded.current) return;
    seeded.current = true;

    const initialFiles = [...(workspace.files ?? [])];
    const challenge = location.state?.challenge;
    if (challenge) {
      initialFiles.push({
        id: `${challenge.id}.js`,
        language: 'javascript',
        code: challenge.starterCode ?? '',
      });
    }

    setFiles(initialFiles);
    setOpenTabs(initialFiles.map((file) => file.id));
    setActiveId(initialFiles[initialFiles.length - 1]?.id ?? null);
    setDocActiveId(workspace.docs?.[0]?.id ?? null);
  }, [workspace, location.state]);

  useEffect(
    () => () => {
      if (statusTimer.current) clearTimeout(statusTimer.current);
    },
    [],
  );

  const activeFile = useMemo(
    () => files.find((file) => file.id === activeId) ?? files[0] ?? null,
    [files, activeId],
  );
  const activeDoc = docs.find((doc) => doc.id === docActiveId) ?? docs[0] ?? null;
  const lineCount = activeFile ? activeFile.code.split('\n').length : 1;
  const lineNumbers = useMemo(() => Array.from({ length: lineCount }, (_, index) => index + 1), [lineCount]);

  const flash = useCallback((text, tone = 'success') => {
    setStatus({ text, tone });
    if (statusTimer.current) clearTimeout(statusTimer.current);
    statusTimer.current = setTimeout(() => setStatus(null), 2400);
  }, []);

  const updateCode = useCallback(
    (value) => {
      setFiles((previous) => previous.map((file) => (file.id === activeId ? { ...file, code: value } : file)));
    },
    [activeId],
  );

  const updateCursor = useCallback(() => {
    const element = textareaRef.current;
    if (!element) return;
    const before = element.value.slice(0, element.selectionStart);
    const rows = before.split('\n');
    setCursor({ line: rows.length, col: rows[rows.length - 1].length + 1 });
  }, []);

  const handleRun = useCallback(() => {
    const name = activeFile?.id ?? 'script.js';
    setBottomTab('consola');
    setBottomOpen(true);
    setConsoleLines((previous) => [
      ...previous,
      `> a executar ${name}`,
      `[${stamp()}] a preparar o ambiente de execucao`,
      `[${stamp()}] codigo carregado com sucesso`,
      `[${stamp()}] Bem-vindo ao IPIB Code!`,
      `[${stamp()}] processo terminado (codigo 0, 0.06s)`,
    ]);
    flash('Codigo executado com sucesso.');
  }, [activeFile, flash]);

  const handleSave = useCallback(() => {
    flash('Exercicio guardado no teu percurso.');
  }, [flash]);

  const handleReset = useCallback(() => {
    const original = workspace?.files?.find((file) => file.id === activeId);
    if (original) {
      setFiles((previous) => previous.map((file) => (file.id === activeId ? { ...file, code: original.code } : file)));
      flash('Ficheiro reiniciado.', 'info');
    }
  }, [activeId, workspace, flash]);

  const handleSubmit = useCallback(() => {
    flash('Submissao registada. Os testes vao correr em breve.');
  }, [flash]);

  const handleKeyDown = (event) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      const element = event.target;
      const start = element.selectionStart;
      const end = element.selectionEnd;
      const value = element.value;
      updateCode(`${value.slice(0, start)}  ${value.slice(end)}`);
      requestAnimationFrame(() => {
        element.selectionStart = start + 2;
        element.selectionEnd = start + 2;
        updateCursor();
      });
      return;
    }
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      handleRun();
      return;
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
      event.preventDefault();
      handleSave();
    }
  };

  const openFile = (id) => {
    setActiveId(id);
    setOpenTabs((previous) => (previous.includes(id) ? previous : [...previous, id]));
  };

  const closeTab = (id) => {
    if (openTabs.length <= 1) return;
    const next = openTabs.filter((tab) => tab !== id);
    setOpenTabs(next);
    if (activeId === id) setActiveId(next[next.length - 1]);
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <Skeleton variant="rect" height={520} />
      </div>
    );
  }

  if (error || !workspace) {
    return (
      <EmptyState
        icon={AlertCircle}
        title="Nao foi possivel abrir o editor"
        description={error || 'O ambiente de trabalho nao esta disponivel neste momento.'}
      />
    );
  }

  return (
    <motion.div
      className={styles.ide}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* ---------------- Top toolbar ---------------- */}
      <div className={styles.toolbar}>
        <div className={styles.tabs}>
          {openTabs.map((id) => {
            const file = files.find((item) => item.id === id);
            if (!file) return null;
            const Icon = fileIcon(id);
            const isActive = id === activeId;
            return (
              <div
                key={id}
                className={cx(styles.tab, isActive && styles.tabActive)}
                role="button"
                tabIndex={0}
                onClick={() => setActiveId(id)}
                onKeyDown={(event) => event.key === 'Enter' && setActiveId(id)}
              >
                <Icon size={14} />
                <span>{id}</span>
                {openTabs.length > 1 && (
                  <button
                    type="button"
                    className={styles.tabClose}
                    onClick={(event) => {
                      event.stopPropagation();
                      closeTab(id);
                    }}
                    aria-label={`Fechar ${id}`}
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className={styles.toolbarActions}>
          {activeFile && (
            <Badge variant="dark" size="sm">
              {activeFile.language}
            </Badge>
          )}
          <Button
            variant="ghost"
            size="sm"
            icon={PanelLeft}
            onClick={() => setExplorerOpen((value) => !value)}
            className={styles.panelToggle}
          >
            Explorador
          </Button>
          <Button
            variant="ghost"
            size="sm"
            icon={FileText}
            onClick={() => setDocsOpen((value) => !value)}
            className={styles.panelToggle}
          >
            Docs
          </Button>
          <Button variant="success" size="sm" icon={Play} onClick={handleRun}>
            Executar codigo
          </Button>
          <Button variant="outline" size="sm" icon={Save} onClick={handleSave}>
            Guardar
          </Button>
          <Button variant="ghost" size="sm" icon={RotateCcw} onClick={handleReset}>
            Reiniciar
          </Button>
          <Button variant="primary" size="sm" icon={Send} onClick={handleSubmit}>
            Submeter exercicio
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {status && (
          <motion.div
            className={cx(styles.status, styles[status.tone])}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            <Info size={14} /> {status.text}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------- Workbench ---------------- */}
      <div className={styles.workbench}>
        <aside className={cx(styles.explorer, explorerOpen && styles.open)}>
          <div className={styles.panelHeader}>
            <span>EXPLORADOR</span>
          </div>

          <div className={styles.folder}>
            <FolderOpen size={15} />
            <span>ipib-project</span>
          </div>

          <ul className={styles.fileTree}>
            {files.map((file) => {
              const Icon = fileIcon(file.id);
              return (
                <li key={file.id}>
                  <button
                    type="button"
                    className={cx(styles.fileItem, file.id === activeId && styles.fileItemActive)}
                    onClick={() => openFile(file.id)}
                  >
                    <Icon size={15} />
                    <span>{file.id}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className={styles.sectionToggle}
            onClick={() => setOpenFilesOpen((value) => !value)}
            aria-expanded={openFilesOpen}
          >
            {openFilesOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            Ficheiros abertos
          </button>

          {openFilesOpen && (
            <ul className={styles.fileTree}>
              {openTabs.map((id) => (
                <li key={id}>
                  <button
                    type="button"
                    className={cx(styles.fileItem, id === activeId && styles.fileItemActive)}
                    onClick={() => setActiveId(id)}
                  >
                    <FileCode size={15} />
                    <span>{id}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </aside>

        <section className={styles.editorPane}>
          {activeFile ? (
            <>
              <div className={styles.codeArea}>
                <div className={styles.gutter} aria-hidden="true">
                  {lineNumbers.map((number) => (
                    <span key={number}>{number}</span>
                  ))}
                </div>
                <textarea
                  ref={textareaRef}
                  className={styles.codeInput}
                  value={activeFile.code}
                  onChange={(event) => {
                    updateCode(event.target.value);
                    updateCursor();
                  }}
                  onKeyDown={handleKeyDown}
                  onKeyUp={updateCursor}
                  onClick={updateCursor}
                  onSelect={updateCursor}
                  spellCheck={false}
                  wrap="off"
                  rows={lineCount}
                  aria-label={`Editor do ficheiro ${activeFile.id}`}
                />
              </div>

              <div className={styles.statusBar}>
                <span>{activeFile.language}</span>
                <span>
                  Ln {cursor.line}, Col {cursor.col}
                </span>
                <span className={styles.statusRight}>UTF-8</span>
              </div>
            </>
          ) : (
            <div className={styles.noFile}>Nenhum ficheiro aberto.</div>
          )}
        </section>

        <aside className={cx(styles.docsPanel, docsOpen && styles.open)}>
          <div className={styles.panelHeader}>
            <span>
              <FileText size={13} /> DOCUMENTACAO
            </span>
          </div>

          <div className={styles.docTabs}>
            {docs.map((doc) => (
              <button
                key={doc.id}
                type="button"
                className={cx(styles.docTab, doc.id === docActiveId && styles.docTabActive)}
                onClick={() => setDocActiveId(doc.id)}
              >
                {doc.title}
              </button>
            ))}
          </div>

          <div className={styles.docBody}>{activeDoc?.content}</div>

          <div className={styles.shortcuts}>
            <span className={styles.shortcutsTitle}>
              <Keyboard size={13} /> Atalhos
            </span>
            <ul>
              {SHORTCUTS.map((shortcut) => (
                <li key={shortcut.keys}>
                  <kbd>{shortcut.keys}</kbd>
                  <span>{shortcut.action}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* ---------------- Console panel ---------------- */}
      <div className={cx(styles.consolePanel, !bottomOpen && styles.consoleCollapsed)}>
        <div className={styles.consoleHead}>
          <div className={styles.consoleTabs}>
            <button
              type="button"
              className={cx(styles.consoleTab, bottomTab === 'consola' && styles.consoleTabActive)}
              onClick={() => {
                setBottomTab('consola');
                setBottomOpen(true);
              }}
            >
              <Terminal size={13} /> Consola
            </button>
            <button
              type="button"
              className={cx(styles.consoleTab, bottomTab === 'problemas' && styles.consoleTabActive)}
              onClick={() => {
                setBottomTab('problemas');
                setBottomOpen(true);
              }}
            >
              <AlertCircle size={13} /> Problemas
            </button>
            <button
              type="button"
              className={cx(styles.consoleTab, bottomTab === 'saida' && styles.consoleTabActive)}
              onClick={() => {
                setBottomTab('saida');
                setBottomOpen(true);
              }}
            >
              <Info size={13} /> Saida
            </button>
          </div>

          <div className={styles.consoleActions}>
            <button
              type="button"
              className={styles.consoleIconButton}
              onClick={() => setConsoleLines([])}
              aria-label="Limpar consola"
            >
              <Trash2 size={15} />
            </button>
            <button
              type="button"
              className={styles.consoleIconButton}
              onClick={() => setBottomOpen((value) => !value)}
              aria-label={bottomOpen ? 'Recolher consola' : 'Expandir consola'}
            >
              {bottomOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
            </button>
          </div>
        </div>

        {bottomOpen && (
          <div className={styles.consoleBody}>
            {bottomTab === 'consola' &&
              (consoleLines.length === 0 ? (
                <span className={styles.consolePlaceholder}>
                  Executa o teu codigo para veres o resultado aqui.
                </span>
              ) : (
                <AnimatePresence initial={false}>
                  {consoleLines.map((line, index) => (
                    <motion.div
                      key={`${index}-${line}`}
                      className={styles.consoleLine}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.16 }}
                    >
                      {line}
                    </motion.div>
                  ))}
                </AnimatePresence>
              ))}

            {bottomTab === 'problemas' && (
              <div className={styles.consoleEmpty}>
                <CheckCircle2 size={16} /> Sem problemas detetados
              </div>
            )}

            {bottomTab === 'saida' && (
              <span className={styles.consolePlaceholder}>
                A saida da execucao e os resultados dos testes aparecem neste painel.
              </span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default CodeEditor;
