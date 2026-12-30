
## Unreleased

- security: Reject invoice ids that CouchDB would treat as something other than a document, such as `_design/../../_all_dbs`. These could reach CouchDB endpoints other than documents, using our login.

## 0.1.0

* Initial release of EOS Name Creation API