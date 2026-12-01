# حاکمیت مخزن: GitHub در برابر GitLab

| موضوع                                                                                            | GitHub                                                      | GitLab                                        |
| ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- | --------------------------------------------- |
| ادغام                                                                                            | Pull Request                                                | Merge Request                                 |
| حفاظت شاخه                                                                                       | Rulesets / Branch protection                                | Protected branches                            |
| بررسی وضعیت                                                                                      | Required status checks (`quality`, `e2e`)                   | Pipelines must succeed                        |
| CI                                                                                               | `.github/workflows/*`                                       | `.gitlab-ci.yml`                              |
| امنیت                                                                                            | Dependabot، Secret scanning (بسته به پلن)، CodeQL (اختیاری) | SAST/Dependency scanning (برخی پولی)          |
| مالکان کد                                                                                        | `CODEOWNERS`                                                | `CODEOWNERS` (تأیید در پلن‌های بالاتر)        |
| به‌روزرسانی وابستگی                                                                              | Dependabot                                                  | فقط یک ابزار فعال شود (Renovate در صورت نیاز) |
| نکته: فایل‌های CI تنظیمات سمت سرور (دسترسی، حفاظت شاخه) را اعمال نمی‌کنند؛ باید دستی تنظیم شوند. |
