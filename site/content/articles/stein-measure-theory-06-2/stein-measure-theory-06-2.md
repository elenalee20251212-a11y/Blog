---
title: Real Analysis 第六章 2 测度空间上的积分与 L1、L2
date: 2026-10-20T17:32:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 33
---

# 6 抽象测度与积分理论

## 2 测度空间上的积分

建立测度空间 $X$ 的基本性质后，便可像 $\mathbb R^d$ 上的 Lebesgue 测度情形一样，推导 $X$ 上可测函数与积分的基本事实。事实上，第一章第 4 节及第二章全部结果都可推广到一般情形，证明几乎逐字相同。为此不再重复这些论证，只陈述主要结果；读者应能自行补上省略的细节。

为避免不必要的复杂性，以下始终假设所考虑的测度空间 $(X,\mathcal M,\mu)$ 是 $\sigma$-有限的。

### 可测函数

取值于扩展实数的 $X$ 上函数 $f$ 称为可测的，如果对所有 $a\in\mathbb R$，都有
$$f^{-1}([ -\infty,a))=\{x\in X:f(x)<a\}\in\mathcal M.$$
按照这个定义，$\mathbb R^d$ 上 Lebesgue 测度情形中得到的可测函数基本性质在此仍成立（见第一章可测函数性质 3–6）。例如，可测函数族对基本代数运算封闭，而且可测函数的逐点极限仍可测。

现在所说的“几乎处处”是相对于测度 $\mu$ 而言的。例如，若 $f,g$ 是 $X$ 上的可测函数，记 $f=g$ 几乎处处，意指
$$\mu(\{x\in X:f(x)\ne g(x)\})=0.$$

$X$ 上的简单函数具有形式
$$\sum_{k=1}^Na_k\chi_{E_k},$$
其中 $E_k$ 是有限测度可测集，$a_k$ 是实数。用简单函数逼近在 Lebesgue 积分的定义中发挥了重要作用。幸运的是，此结果在抽象情形下仍成立。

- 设 $f$ 是测度空间 $(X,\mathcal M,\mu)$ 上的非负可测函数。则存在简单函数列 $\{\varphi_k\}_{k=1}^{\infty}$，满足对所有 $x$，
  $$\varphi_k(x)\le\varphi_{k+1}(x)\quad\text{且}\quad\lim_{k\to\infty}\varphi_k(x)=f(x).$$

一般地，若 $f$ 仅假设可测，则存在简单函数列 $\{\varphi_k\}_{k=1}^{\infty}$，使对所有 $x$，
$$|\varphi_k(x)|\le|\varphi_{k+1}(x)|\quad\text{且}\quad\lim_{k\to\infty}\varphi_k(x)=f(x).$$
只需对第一章定理 4.1、4.2 的证明作显然的微小修改即可证明这一结果。这里要用到 $X$ 的技术条件 $\sigma$-有限性：若写成 $X=\bigcup_kF_k$，其中 $F_k\in\mathcal M$ 且测度有限，则这些 $F_k$ 在定理 4.1（第一章）证明中起到正方体 $Q_k$ 的作用。

另一个可直接推广的重要结果是 Egorov 定理。

- 设 $\{f_k\}_{k=1}^{\infty}$ 是定义在可测集 $E\subset X$ 上的可测函数列，$\mu(E)<\infty$，且 $f_k\to f$ 几乎处处。则对每个 $\epsilon>0$，存在集合 $A_\epsilon$，使得 $A_\epsilon\subset E$、$\mu(E\setminus A_\epsilon)\le\epsilon$，并且 $f_k\to f$ 在 $A_\epsilon$ 上一致收敛。

### 积分的定义与主要性质

第二章从简单函数上的定义出发、分四步构造 Lebesgue 积分的做法，可推广到 $\sigma$-有限测度空间 $(X,\mathcal M,\mu)$。这样便得到 $X$ 上非负可测函数 $f$ 关于测度 $\mu$ 的积分，记作
$$\int_Xf(x)\,d\mu(x).$$
若不会产生混淆，有时也简记为 $\int_X f\,d\mu$、$\int f\,d\mu$ 或 $\int f$。若可测函数 $f$ 满足
$$\int_X|f(x)|\,d\mu(x)<\infty,$$
则称 $f$ 可积。积分的初等性质（如线性与单调性）在一般情形下仍成立，以下基本极限定理也成立。

(i) Fatou 引理。若 $\{f_n\}$ 是 $X$ 上非负可测函数列，则
$$\int\liminf_{n\to\infty}f_n\,d\mu\le\liminf_{n\to\infty}\int f_n\,d\mu.$$

(ii) 单调收敛定理。若 $\{f_n\}$ 是非负可测函数列且 $f_n\nearrow f$，则
$$\lim_{n\to\infty}\int f_n=\int f.$$

(iii) 控制收敛定理。若可测函数列 $\{f_n\}$ 几乎处处收敛到 $f$，且存在可积函数 $g$ 使 $|f_n|\le g$，则
$$\int|f_n-f|\,d\mu\to0\quad\text{当 }n\to\infty\text{ 时},$$
从而
$$\int f_n\,d\mu\to\int f\,d\mu\quad\text{当 }n\to\infty\text{ 时}.$$

### 空间 $L^1(X,\mu)$ 与 $L^2(X,\mu)$

测度空间 $(X,\mathcal M,\mu)$ 上可积函数关于“几乎处处相等”取等价类，构成带范数的向量空间，记作 $L^1(X,\mu)$，其范数为
$$
\tag{4}
\|f\|_{L^1(X,\mu)}=\int_X|f(x)|\,d\mu(x).
$$
类似地，$L^2(X,\mu)$ 由满足 $\int_X|f(x)|^2\,d\mu(x)<\infty$ 的可测函数关于几乎处处相等取等价类构成，其范数为
$$
\tag{5}
\|f\|_{L^2(X,\mu)}=\left(\int_X|f(x)|^2\,d\mu(x)\right)^{1/2}.
$$
该空间上的内积为
$$ (f,g)=\int_Xf(x)g(x)\,d\mu(x).$$

第二章命题 2.1、定理 2.2 的证明，以及第四章第 1 节的结果都可推广到一般情形，因此：

- $L^1(X,\mu)$ 是完备赋范向量空间。
- $L^2(X,\mu)$ 是 Hilbert 空间，且可能不可分。

## 3 例子

现在讨论抽象理论的若干有用例子。
