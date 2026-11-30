---
title: "代数几何 I：习题单 5"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-ex-05
category: mathematics/algebraic-geometry/scholze-ag1
order: 34
---

# 习题单 5（2016-11-22 交）

**习题 1（4 分）**：令 $R$ 是一个局部环，$S:=\operatorname{Spec}(R)$，令 $s\in S$ 是唯一的闭点。证明，对每个概形 $X$，映射

$$
\operatorname{Hom}(S,X)\longrightarrow\bigl\{(x,\varphi)\mid x\in X，\ \varphi:\mathcal{O}_{X,x}\to R\text{ 是局部环同态}\bigr\}
$$

将概形态射 $f:S\to X$ 送到二元组

$$
\bigl(f(s),\mathcal{O}_{X,f(s)}\longrightarrow\mathcal{O}_{S,s}\cong R\bigr)
$$

是一个双射。

**习题 2（4 分）**：令 $\mathcal{C}$ 是一个范畴。对 $X\in\mathcal{C}$，令

$$
h_X:=\operatorname{Hom}_{\mathcal{C}}(-,X):\mathcal{C}^{\mathrm{op}}\to\operatorname{Sets}
$$

是相应的函子。令 $F:\mathcal{C}^{\mathrm{op}}\to\operatorname{Sets}$ 是任意函子。

1. 证明 Yoneda 引理，即映射

   $$
   \operatorname{Hom}(h_X,F)\longrightarrow F(X)，\qquad\eta\longmapsto\eta_X(\operatorname{Id}_X)
   $$

   是一个关于 $X$ 与 $F$ 都自然的双射。
2. 令 $S$ 是一个概形，令 $X\to S$、$Y\to S$ 是两个在 $S$ 上的概形。令 $\mathcal{C}=(\operatorname{Sch}/S)$，令 $\mathcal{D}\subseteq\mathcal{C}$ 是由对象 $Z\to S\in\mathcal{C}$ 中 $Z$ 为仿射概形者构成的满子范畴。令 $\operatorname{Hom}_S(X,Y)$ 表示 $S$ 上概形态射 $f:X\to Y$ 的集合。证明存在双射

   $$
   \operatorname{Hom}_S(X,Y)\cong\operatorname{Hom}(h_X,h_Y)\cong\operatorname{Hom}(h_X|_{\mathcal{D}},h_Y|_{\mathcal{D}})，
   $$

   其中 $F|_{\mathcal{D}}$ 表示将函子 $F:\mathcal{C}^{\mathrm{op}}\to\operatorname{Sets}$ 限制到 $\mathcal{D}^{\mathrm{op}}$。

**习题 3（4 分）**：令 $X,Y,S$ 是三个概形，并假设有态射 $f:X\to S$、$g:Y\to S$。证明典范态射$$\pi:|X\times_SY|\longrightarrow|X|\times_{|S|}|Y|$$是满射，并确定它的纤维。通过给出例子说明 $\pi$ 的纤维可以是无限的，也可以是不连通的。

**习题 4（4 分）**：令 $k$ 是一个域。描述下列每个态射 $\operatorname{Spec}(B)\to\operatorname{Spec}(A)$ 在所有点处的纤维，其中各情形中的态射都对应于典范环同态 $A\to B$：

1. $\operatorname{Spec}(k[T,U]/(TU-1))\to\operatorname{Spec}(k[T])$；
2. $\operatorname{Spec}(k[T,U]/(T^2-U^2))\to\operatorname{Spec}(k[T])$；
3. $\operatorname{Spec}(k[T,U]/(T^2+U^2))\to\operatorname{Spec}(k[T])$；
4. $\operatorname{Spec}(k[T,U]/(TU))\to\operatorname{Spec}(k[T])$。

