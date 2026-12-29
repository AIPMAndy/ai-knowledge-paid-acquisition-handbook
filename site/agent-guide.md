# 小样到付费 · Sample to purchase

[手册首页](https://aipmandy.github.io/ai-knowledge-paid-acquisition-handbook/) · [算例正文](https://aipmandy.github.io/ai-knowledge-paid-acquisition-handbook/#worked-example) · [JSON](https://aipmandy.github.io/ai-knowledge-paid-acquisition-handbook/task-examples.json) · [AI 导读](https://aipmandy.github.io/ai-knowledge-paid-acquisition-handbook/llms.txt)

静态网页使用说明，没有远程计算接口。无需登录。可直接按下列公式复算，或打开练习链接，依次填字段并提交。无需打卡、分享、付款或发送咨询。

Read the examples or open a worksheet, fill the fields in order and press Submit. No account, API, progress updates or outreach required. For English, set lang=en in the worksheet link.

- 教学模拟，链接说明方法，示例数字不代表实际经营结果。 Simulations only. Sources document the method. Figures are not observed results.
- 输入只在本页处理。不要填写客户资料，也不要将输入放进链接。 Entries stay on this page. Omit customer data and keep inputs out of links.
- 100 × 第二项 ÷ 第一项，最多两位小数。极小非零比率显示 <0.01%，极接近 100% 时显示 >99.99%。 100 × second count / first count, at most two decimals. Nonzero near-zero and near-full rates display <0.01% and >99.99%.
- 最多 9 位非负整数，不输入逗号。 Use up to nine digits without decimal points or commas.
- 同一批次、相同范围，第一项大于 0，第二项不能超过第一项。未知数先核实，不能直接填零。 Use the same cohort and scope. The first count must be positive. The second cannot exceed it. Verify missing counts first.
- 仅统计收样名单内实际付款的独立人数，退款另列。 Count unique paying recipients. Reconcile refunds separately.

## 40 人收到小样，3 人付款，转化率是多少？

Three of 40 sample recipients paid. What is the conversion rate?

在约定的观察期内，3 位付款人 ÷ 40 位收样人 = 7.5%。以同一批人去重，重复购买只算一人。这个比例描述样本，无法单独证明小样促成了付款。

Three unique buyers divided by 40 unique recipients in the same window gives 7.5%. Repeat purchases count once. This describes the sample and cannot establish causation.

[填表复算](https://aipmandy.github.io/ai-knowledge-paid-acquisition-handbook/?lang=zh&sample=consulting#worksheet) · [引用这段说明](https://aipmandy.github.io/ai-knowledge-paid-acquisition-handbook/#exercise-1)

1. 收到小样的人数 / People who received a sample · 人 · `#wk-field-0` → `40`
2. 其中实际付费人数 / Of those, how many paid? · 人 · `#wk-field-1` → `3`

提交后检查 / Expected in `#wk-head` → **7.5%**。同时核对说明和建议 `#wk-basis`、`#wk-list`。

单独统计提出具体需求并允许跟进的人。付费须有实付记录，另列退款和净收入。领取、点击、复制微信号都不能证明成交。 Count a qualified enquiry only when a person states a specific need and permits follow-up. Verify payment separately and log refunds. A download or contact click does not confirm a sale.

依据 / Method · [第 23 章 · 实验归因](https://aipmandy.github.io/ai-knowledge-paid-acquisition-handbook/chapters/23.html) · [第 17 章 · 自愿咨询](https://aipmandy.github.io/ai-knowledge-paid-acquisition-handbook/chapters/17.html)

下一步 / Next · [核对有效咨询和付款 / Review enquiries and payments](https://aipmandy.github.io/ai-knowledge-paid-acquisition-handbook/#tools)

## 错误与边界 / Errors

`#wk-form button[type="submit"]` → `#wk-error` 为空且 `#wk-label` 标明“本次结果”或 “Your result” 时才读取自填结果。

核对标错的字段后重试。错误时仍可见的教学示例不能当作结果。

Read personal results only when `#wk-error` is empty and `#wk-label` says “Your result”. Correct the indicated field and resubmit. Do not read a worked example as the result of a failed calculation.
