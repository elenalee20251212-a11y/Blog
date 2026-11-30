---
title: "代数几何 II：习题 12"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-ex-12
category: mathematics/algebraic-geometry/scholze-ag2
order: 35
---

# 习题 12

**题目 1（4 分）**：设 $f:Y\to X$ 是概形的态射。令 $E\in D(X)$ 是由有限秩局部自由 $\mathcal O_X$-模组成的有界复形，令 $C\in D^+(Y)$ 是一个 $\mathcal O_Y$-模复形。

1. 构造自然态射
   $$
   \Phi_{C,E}:Rf_*C\otimes_{\mathcal O_X}^{\mathrm L}E\longrightarrow Rf_*\bigl(C\otimes_{\mathcal O_Y}^{\mathrm L}Lf^*E\bigr)。
   $$
2. 证明 $\Phi_{C,E}$ 是 $D^+(Y)$ 中的同构。

提示：在第 1 问中，对层使用局部截面 $e\in E$ 定义映射
$$
C\longrightarrow C\otimes_{\mathcal O_Y}f^*E，\qquad c\longmapsto c\otimes f^*(e)。
$$
然后可以使用：与有限秩局部自由层张量保持内射层。第 2 问将陈述化归为局部陈述，再化归为 $E\simeq\mathcal O_X$ 的情形。

**题目 2（4 分）**：设 $k$ 是一个域，$X,Y$ 是两个在 $k$ 上拟紧且分离的概形。设 $F$ 是有限秩局部自由的 $\mathcal O_X$-模，$G$ 是拟凝聚的 $\mathcal O_Y$-模。令
$$
p:X\times_kY\to X,\qquad q:X\times_kY\to Y
$$
分别为两个投影。证明 Künneth 公式：对 $n\ge0$，
$$
H^n(X\times_kY,p^*F\otimes_{\mathcal O_{X\times_kY}}q^*G)
\simeq\bigoplus_{i+j=n}H^i(X,F)\otimes_kH^j(Y,G)。
$$

提示：利用题目 1 中的投影公式和平坦底变换，计算
$$
R\Gamma(X\times_kY,-)\simeq R\Gamma(X,Rp_*(-))。
$$
然后使用或证明：每个 $k$-向量空间复形都拟同构于其上同调群。

**题目 3（4 分）**：设 $k$ 是代数闭域，$X$ 是 $k$ 上的椭圆曲线，即 $X$ 是亏格为 $1$ 的紧合光滑曲线，并带有指定的基点 $x_0\in X(k)$。证明 $X$ 可以嵌入 $\mathbb P_k^2$，成为由仿射 Weierstrass 方程
$$
y^2+a_1xy+a_3y=x^3+a_2x^2+a_4x+a_6
$$
定义的平面曲线，并且 $x_0$ 映到点
$$
(x:y:z)=(0:1:0)。
$$

提示：利用黎曼–洛赫和 Serre 对偶证明，对所有 $n\ge1$，有
$$
\dim_kH^0(X,\mathcal O_X(nx_0))=n。
$$
然后取
$$
x\in H^0(X,\mathcal O_X(2x_0))\setminus H^0(X,\mathcal O_X(x_0))
\subseteq H^0(X,\mathcal O_X(3x_0))
$$
以及
$$
y\in H^0(X,\mathcal O_X(3x_0))\setminus H^0(X,\mathcal O_X(2x_0))。
$$

**题目 4（4 分）**：设 $R$ 是一个环。令
$$
\Omega^{1,\mathrm{cont}}_{R((t))/R}:=R((t))\otimes_{R[t]}\Omega^1_{R[t]/R}=R((t))\,dt。
$$

1. 设
   $$
   f(t)=a_1t+a_2t^2+\cdots\in R((t)),
   $$
   其中 $a_1\in R^\times$ 是单位。证明
   $$
   \alpha_f:R((t))\longrightarrow R((t)),\qquad t\longmapsto f(t)
   $$
   是 $R((t))$ 的自同构。
2. 证明留数映射
   $$
   \operatorname{res}:\Omega^{1,\mathrm{cont}}_{R((t))/R}\longrightarrow R,\qquad \sum_{n\ge-m}b_nt^n\,dt\longmapsto b_{-1}
   $$
   在第 1 问中 $\alpha_f$ 在 $\Omega^{1,\mathrm{cont}}_{R((t))/R}$ 上诱导的自同构下不变。

提示：对 $m\ge0$，使用讲义中 $R=\mathbb C$ 时已知的结论，推出它对如下 $R=\mathbb Z[a_1^{\pm1},a_2,\ldots,b_{-m},b_{-m+1},\ldots,b_{-1}]$ 上的通用自同构成立：
$$
f^{\mathrm{univ}}(t)=a_1t+a_2t^2+\cdots，
$$
以及微分
$$
\sum_{n\ge-m}b_nt^n\,dt。
$$
然后推出一般情形。

提交时间：2017 年 7 月 17 日（星期一）。

