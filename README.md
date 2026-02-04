# Table of Contents
1. [What is this?][#overview]
2. [How do I start developing?][installation]
3. [What's being developed?][development-status]

# Overview

For now the, this app has the same name as the repository, DANTEC, although I suggest we
change it.

Currently this contains code supporting the front-end of the app.  Details of
this code are below.

# Installing

To install, first make sure that node.js is installed in your environment; this
should give you the `npm` command.  Then to install, run
```bash
npm install
```

Several commands are available through `npm`.  To run the tests,
issue
```bash
npm test
```
To start a development server to see what components are available (and where
they are in development) run
```bash
npm run dev
```
Linting can be run via
```bash
npm run lint
```
(I am currently linting now.)

# Development Status

There are several software components that need to be created.  I am currently
focussing on the DO Modifier althought the DO Viewer will be adjacent to this
software component.

## Design Goal

DANTEc will publish Datasets.  Before publishing, there will be UserProjects that
act a lot like Datasets but without a DOI and with different structure and probably less constraints.
Within both Datasets and UserProjects, we will have structured metadata and
[largish] files.

In essence, both Datasets and UserProjects are similar to folders or
directories in a NFS system.  That is a simple Dataset or a UserProject can be thought
of like

root/
  - sub-dir_1/
    - file1
    - file2
  - sub-dir-2/
    - subsubdir/
      - file3

like a within a file system.  Of course this structure does not contain
metadata, which is important, but it is easy enough to include by changing to
JSON format
```json
{"name": "root",
 "sub-dirs": [
   {"name": "sub-dir-1",
    "files : [{"name": "file1"}, {"name": "file2"}]},
   {"name": "sub-dir-2",
    "sub-dirs": [
     {"sub-dirs": [
       {"name": "subsubdir",
        "files": ["file3"]}]}]}]}
```
This contains the same information as the folder structure but in JSON
notation.  Also, it is easy to see how additional metadata information may be added by
adding additional fields/attributes to the objects.

So if we want to be able to make Datasets and UserProjects, then we can
just manipulate JSON formatted strings --- which is how they will be stored
in the S3 store anyway, so win-win.

However, how should we be doing such manipulations?  To answer this,
I look to standard NFS file widgets like Files on GNOME.
Essentially, the design will be to have a widget that acts more or less
like Files in GNOME but that is able to modify JSON-formatted files and
link to files that will be uploaded.  I'll detail this design below and list
components and data aspects that are in progress.

Incidentally, the Viewer will have a somewhat similar goal, the difference will
be that it will be read-only.  I do not intend to use the same approach, but
the data aspects are identical.
