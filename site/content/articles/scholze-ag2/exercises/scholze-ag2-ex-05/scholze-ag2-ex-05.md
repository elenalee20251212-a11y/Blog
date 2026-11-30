---
title: "代数几何 II：习题 5"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-ex-05
category: mathematics/algebraic-geometry/scholze-ag2
order: 28
---

# 习题 5

**题目 1（4 分）**：设 $A$ 是一个环，$a\in A^\times$ 是单位。设 $n\in\mathbb Z$ 在 $A$ 中可逆。证明
$$
\operatorname{Spec}\bigl(A[X]/(X^n-a)\bigr)\longrightarrow\operatorname{Spec}A
$$
是有限且 étale 的。

**题目 2（4 分）**：设 $k$ 是一个域，$f:X\to\operatorname{Spec}(k)$ 是局部有限型的映射。证明以下断言等价：

1. $f$ 是 étale 的；
2. $f$ 是非分歧的；
3. $f$ 光滑且局部拟有限；
4. $X$ 是概形 $\operatorname{Spec}(l)$ 的不交并，其中 $l/k$ 是有限可分域扩张。

**提示**：令 $K$ 为 $k$ 的代数闭包。证明对 $f$ 而言，每个断言成立，当且仅当对
$$
f_K:X_K:=X\times_{\operatorname{Spec}(k)}\operatorname{Spec}(K)\longrightarrow\operatorname{Spec}(K)
$$
成立；例如，讲义中已经证明了 $f_K$ 光滑蕴含 $f$ 光滑。如果 $K=k$，使用对 $X$ 中的闭点 $x$ 有
$$
\mathfrak m_{X,x}/\mathfrak m_{X,x}^2\simeq\Omega^1_{X/k}\otimes k(x)。
$$

**题目 3（4 分）**：设 $K/k$ 是有限生成域扩张。证明以下断言等价：

1. $\operatorname{Spec}(K)\to\operatorname{Spec}(k)$ 形式光滑；
2. $K/k$ 可分，即 $K$ 包含一个纯超越子域
   $$
   L=k(x_1,\ldots,x_n)，
   $$
   使得 $K/L$ 是可分代数扩张。

**提示**：为了证明第 1 部分蕴含第 2 部分，取 $x_1,\ldots,x_n\in K$，使微分 $dx_i$ 构成 $\Omega^1_{K/k}$ 的一个基。利用形式光滑性，推出诱导映射
$$
\operatorname{Spec}(K)\longrightarrow\operatorname{Spec}\bigl(k(x_1,\ldots,x_n)\bigr)
$$
是形式 étale 的。使用题目 2 推出 $K/L$ 是有限可分扩张。

**题目 4（4 分）**：设 $A\to B$ 是环映射，并且 $B$ 是 $A$ 上的有限秩自由模。对 $b\in B$，令
$$
\operatorname{tr}_{B/A}(b)\in A
$$
为如下自同态的迹：
$$
b\cdot:B\longrightarrow B,\qquad b'\longmapsto bb'。
$$
证明
$$
\operatorname{Spec}(B)\longrightarrow\operatorname{Spec}(A)
$$
是（有限）étale 的，当且仅当迹双线性型
$$
\operatorname{Tr}_{B/A}:B\otimes_AB\longrightarrow A,\qquad (b,b')\longmapsto\operatorname{tr}_{B/A}(bb')
$$
非退化，即它诱导出同构
$$
B\xrightarrow{\sim}\operatorname{Hom}_A(B,A),\qquad b\longmapsto\operatorname{Tr}_{B/A}(b,-)。
$$

**备注/提示**：归约到 $A$ 是代数闭域的情形。若只假设 $B$ 在 $A$ 上局部自由且有限秩，则对迹配对作适当定义后，同样的陈述也成立。

提交时间：2017 年 5 月 22 日（星期一）。
