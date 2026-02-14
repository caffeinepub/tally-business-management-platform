import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Download, Save, Plus, Trash2, Table as TableIcon } from 'lucide-react';
import { toast } from 'sonner';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

interface Document {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export default function DocumentEditor() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [currentDoc, setCurrentDoc] = useState<Document | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const quillRef = useRef<ReactQuill>(null);

  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      [{ font: [] }],
      [{ size: [] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{ list: 'ordered' }, { list: 'bullet' }, { indent: '-1' }, { indent: '+1' }],
      [{ align: [] }],
      [{ color: [] }, { background: [] }],
      ['link', 'image', 'video'],
      ['clean'],
    ],
  };

  const formats = [
    'header',
    'font',
    'size',
    'bold',
    'italic',
    'underline',
    'strike',
    'blockquote',
    'list',
    'bullet',
    'indent',
    'align',
    'color',
    'background',
    'link',
    'image',
    'video',
  ];

  const handleNewDocument = () => {
    const newDoc: Document = {
      id: Date.now().toString(),
      title: 'Untitled Document',
      content: '',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setDocuments([...documents, newDoc]);
    setCurrentDoc(newDoc);
    setTitle(newDoc.title);
    setContent(newDoc.content);
    toast.success('New document created');
  };

  const handleSaveDocument = () => {
    if (!currentDoc) {
      toast.error('No document selected');
      return;
    }

    const updatedDoc = {
      ...currentDoc,
      title,
      content,
      updatedAt: new Date(),
    };

    setDocuments(documents.map((doc) => (doc.id === currentDoc.id ? updatedDoc : doc)));
    setCurrentDoc(updatedDoc);
    toast.success('Document saved successfully');
  };

  const handleLoadDocument = (doc: Document) => {
    setCurrentDoc(doc);
    setTitle(doc.title);
    setContent(doc.content);
  };

  const handleDeleteDocument = (docId: string) => {
    setDocuments(documents.filter((doc) => doc.id !== docId));
    if (currentDoc?.id === docId) {
      setCurrentDoc(null);
      setTitle('');
      setContent('');
    }
    toast.success('Document deleted');
  };

  const handleExportPDF = () => {
    if (!currentDoc) {
      toast.error('No document to export');
      return;
    }

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>${title}</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 20px; }
              h1, h2, h3, h4, h5, h6 { margin-top: 20px; }
              table { border-collapse: collapse; width: 100%; margin: 20px 0; }
              table, th, td { border: 1px solid #ddd; padding: 8px; }
            </style>
          </head>
          <body>
            <h1>${title}</h1>
            ${content}
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
    toast.success('Document exported to PDF');
  };

  const handleExportWord = () => {
    if (!currentDoc) {
      toast.error('No document to export');
      return;
    }

    const htmlContent = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
        <head><meta charset='utf-8'><title>${title}</title></head>
        <body>
          <h1>${title}</h1>
          ${content}
        </body>
      </html>
    `;

    const blob = new Blob(['\ufeff', htmlContent], {
      type: 'application/msword',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${title}.doc`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Document exported to Word');
  };

  const insertTable = () => {
    const quill = quillRef.current?.getEditor();
    if (quill) {
      const range = quill.getSelection();
      if (range) {
        const tableHTML = `
          <table style="border-collapse: collapse; width: 100%;">
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">Cell 1</td>
              <td style="border: 1px solid #ddd; padding: 8px;">Cell 2</td>
              <td style="border: 1px solid #ddd; padding: 8px;">Cell 3</td>
            </tr>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">Cell 4</td>
              <td style="border: 1px solid #ddd; padding: 8px;">Cell 5</td>
              <td style="border: 1px solid #ddd; padding: 8px;">Cell 6</td>
            </tr>
          </table>
        `;
        quill.clipboard.dangerouslyPasteHTML(range.index, tableHTML);
        toast.success('Table inserted');
      }
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-7xl">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-6 w-6" />
            Document Editor
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="editor" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="editor">Editor</TabsTrigger>
              <TabsTrigger value="documents">My Documents</TabsTrigger>
            </TabsList>

            <TabsContent value="editor" className="space-y-4">
              <div className="flex gap-2 flex-wrap">
                <Button onClick={handleNewDocument} variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  New Document
                </Button>
                <Button onClick={handleSaveDocument} variant="default">
                  <Save className="h-4 w-4 mr-2" />
                  Save
                </Button>
                <Button onClick={insertTable} variant="outline">
                  <TableIcon className="h-4 w-4 mr-2" />
                  Insert Table
                </Button>
                <Button onClick={handleExportPDF} variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export PDF
                </Button>
                <Button onClick={handleExportWord} variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Word
                </Button>
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Document Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter document title"
                />
              </div>

              <div className="space-y-2">
                <Label>Content</Label>
                <div className="border rounded-md">
                  <ReactQuill
                    ref={quillRef}
                    theme="snow"
                    value={content}
                    onChange={setContent}
                    modules={modules}
                    formats={formats}
                    style={{ minHeight: '400px' }}
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="documents" className="space-y-4">
              {documents.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No documents yet. Create your first document!</p>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {documents.map((doc) => (
                    <Card key={doc.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <CardTitle className="text-lg">{doc.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">
                          Last updated: {doc.updatedAt.toLocaleDateString()}
                        </p>
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleLoadDocument(doc)}
                            variant="outline"
                            size="sm"
                            className="flex-1"
                          >
                            Open
                          </Button>
                          <Button
                            onClick={() => handleDeleteDocument(doc.id)}
                            variant="destructive"
                            size="sm"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
