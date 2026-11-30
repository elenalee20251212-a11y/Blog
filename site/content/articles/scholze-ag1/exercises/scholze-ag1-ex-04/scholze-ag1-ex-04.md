---
title: "代数几何 I：习题单 4"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-ex-04
category: mathematics/algebraic-geometry/scholze-ag1
order: 33
---

# 习题单 4（2016-11-15 交）

**习题 1（4 分）**：令 $X$ 是一个拓扑空间，令 $\mathcal{F}$ 是前层

$$
U\longmapsto\{f:U\to\mathbb{R}\mid f\text{ 连续且有界}\}
$$

描述 $\mathcal{F}$ 的层化 $\widetilde{\mathcal{F}}$。

**习题 2（4 分）**：令 $(X,\mathcal{O}_X)$ 是一个局部环空间。

1. 令 $U\subseteq X$ 是一个既开又闭的子集。证明存在唯一的截面 $e_U\in\Gamma(X,\mathcal{O}_X)$，使得对所有开子集 $V\subseteq U$ 都有 $e_U|_V=1$，对所有开子集 $V\subseteq X\setminus U$ 都有 $e_U|_V=0$。证明 $U\mapsto e_U$ 给出双射

   $$
   \operatorname{OC}(X)\longleftrightarrow\operatorname{Idem}(\Gamma(X,\mathcal{O}_X))
   $$

   其中左边是 $X$ 的开闭子集的集合，右边是 $\Gamma(X,\mathcal{O}_X)$ 中幂等元的集合。
2. 对 $U,U'\in\operatorname{OC}(X)$，证明

   $$
   e_Ue_{U'}=e_{U\cap U'}。
   $$

3. 证明以下条件等价：$X$ 是连通的；$\Gamma(X,\mathcal{O}_X)$ 不含满足 $e\neq0,1$ 的幂等元；$\Gamma(X,\mathcal{O}_X)$ 不同构于两个非零环 $R_1,R_2$ 的乘积 $R_1\times R_2$。

**习题 3（4 分）**：令 $p$ 是素数，令 $\mathbb{F}_p$ 是含 $p$ 个元素的域，并令

$$
i(p):\operatorname{Spec}(\mathbb{F}_p)\longrightarrow\operatorname{Spec}(\mathbb{Z})
$$

是典范态射。若环 $A$ 满足 $p\cdot1_A=0$，则称 $A$ 的特征为 $p$。令 $X$ 是一个概形。证明下列条件等价：

1. 对每个开子集 $U\subseteq X$，环 $\Gamma(U,\mathcal{O}_X)$ 的特征为 $p$。
2. 环 $\Gamma(X,\mathcal{O}_X)$ 的特征为 $p$。
3. 典范概形态射 $X\to\operatorname{Spec}(\mathbb{Z})$ 分解通过 $i(p)$。

这些条件是否也等价于以下条件？

4. 对所有 $x\in X$，剩余域 $k(x)$ 的特征为 $p$。

**习题 4（4 分）**：令 $U_i$（$i=1,2$）是两个概形。令 $V_i\subseteq U_i$ 是开子集，并令

$$
\varphi:V_1\xrightarrow{\ \sim\ }V_2
$$

是一个同构。

1. 证明存在一个概形 $X$，它带有开子集 $W_i\subseteq X$ 以及同构

   $$
   \alpha_i:U_i\xrightarrow{\ \sim\ }W_i，\qquad i=1,2，
   $$

   使得

   $$
   \alpha_i^{-1}(W_1\cap W_2)=V_i，
   $$

   且

   $$
   \varphi=\alpha_2^{-1}\circ\alpha_1|_{V_1}。
   $$

   注：我们称 $X$ 是沿着 $\varphi$ 将 $U_1$ 与 $U_2$ 粘合得到的概形。
2. 令 $A$ 是一个环，令 $X_{\pm1}$ 是沿同构

   $$
   \varphi_{\pm1}:\operatorname{Spec}(A[T,T^{-1}])\longrightarrow\operatorname{Spec}(A[T,T^{-1}])，\qquad T\longmapsto T^{\pm1}
   $$

   将 $U_1=U_2=\operatorname{Spec}(A[T])$ 粘合得到的概形。证明 $X_{\pm1}$ 不是仿射概形。

   注：$X_1$ 称为 $A$ 上带双原点的仿射直线，$X_{-1}$ 称为射影直线。

